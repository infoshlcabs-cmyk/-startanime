import { readFileSync, writeFileSync } from "node:fs";

const NOW = Date.now();
const TODAY = new Date(NOW).toISOString().slice(0, 10);
const ALLOWED = new Set(["SEQUEL", "PREQUEL", "SIDE_STORY", "SPIN_OFF", "ALTERNATIVE", "PARENT", "SUMMARY", "COMPILATION"]);
const QUERY = `query ($ids: [Int]) {
  Page(perPage: 50) {
    media(id_in: $ids, type: ANIME) {
      id
      idMal
      title { romaji english }
      format
      episodes
      duration
      status
      isAdult
      siteUrl
      startDate { year month day }
      endDate { year month day }
      nextAiringEpisode { episode airingAt }
      relations {
        edges {
          relationType
          node {
            id
            type
            format
            isAdult
            title { romaji english }
          }
        }
      }
    }
  }
}`;

function dateOf(value) {
  if (!value?.year) return null;
  if (!value.month) return String(value.year);
  const month = String(value.month).padStart(2, "0");
  if (!value.day) return `${value.year}-${month}`;
  return `${value.year}-${month}-${String(value.day).padStart(2, "0")}`;
}

function dateSpecificity(value) {
  if (!value || typeof value !== "string") return 0;
  return value.split("-").filter(Boolean).length;
}

function keepRicherDate(existing, incoming) {
  if (incoming == null) return existing ?? null;
  if (existing == null) return incoming;
  if (dateSpecificity(incoming) < dateSpecificity(existing)) return existing;
  return incoming;
}

function runtimeFor(format, episodes, duration) {
  if (episodes && duration) return episodes * duration;
  if (format === "MOVIE" && duration) return duration;
  return null;
}

function catalogPatch(media) {
  const next = media.nextAiringEpisode;
  if (media.status === "NOT_YET_RELEASED") {
    const announced = media.episodes
      ? `${media.episodes} ${media.episodes === 1 ? "episode is" : "episodes are"} listed as announced. Nothing has aired, so this row is left out of the time estimate.`
      : "No episode count is published yet. Nothing has aired, so this row is left out of the time estimate.";
    return {
      episodes: null,
      episodesListed: null,
      durationMin: media.duration ?? null,
      runtimeMin: null,
      status: media.status,
      start: dateOf(media.startDate),
      end: dateOf(media.endDate),
      romaji: media.title.romaji,
      malId: media.idMal ?? null,
      anilistUrl: media.siteUrl || `https://anilist.co/anime/${media.id}`,
      malUrl: media.idMal ? `https://myanimelist.net/anime/${media.idMal}` : null,
      airingNote: announced
    };
  }
  if (next?.episode && next.airingAt * 1000 > NOW) {
    const aired = next.episode - 1;
    const listed = media.episodes && media.episodes !== aired ? media.episodes : null;
    const when = new Date(next.airingAt * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC";
    const length = media.duration ? ` at ${media.duration} minutes each` : "";
    return {
      episodes: aired,
      episodesListed: listed,
      durationMin: media.duration ?? null,
      runtimeMin: runtimeFor(media.format, aired, media.duration),
      status: media.status,
      start: dateOf(media.startDate),
      end: dateOf(media.endDate),
      romaji: media.title.romaji,
      malId: media.idMal ?? null,
      anilistUrl: media.siteUrl || `https://anilist.co/anime/${media.id}`,
      malUrl: media.idMal ? `https://myanimelist.net/anime/${media.idMal}` : null,
      airingNote: `AniList schedule checked ${TODAY}: the next episode is ${next.episode} at ${when}. This row counts ${aired} episode${aired === 1 ? "" : "s"} already behind that slot${length}.`
    };
  }
  const episodes = media.episodes ?? null;
  return {
    episodes,
    episodesListed: null,
    durationMin: media.duration ?? null,
    runtimeMin: runtimeFor(media.format, episodes, media.duration),
    status: media.status,
    start: dateOf(media.startDate),
    end: dateOf(media.endDate),
    romaji: media.title.romaji,
    malId: media.idMal ?? null,
    anilistUrl: media.siteUrl || `https://anilist.co/anime/${media.id}`,
    malUrl: media.idMal ? `https://myanimelist.net/anime/${media.idMal}` : null,
    airingNote: null
  };
}

async function fetchIds(ids) {
  const found = new Map();
  for (let i = 0; i < ids.length; i += 50) {
    const slice = ids.slice(i, i + 50);
    let attempt = 0;
    while (true) {
      attempt += 1;
      let response;
      try {
        response = await fetch("https://graphql.anilist.co", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "User-Agent": "StartAnimeCatalog/1.0 (watch-order tracker; contact: infoshlcabs@gmail.com)"
          },
          body: JSON.stringify({ query: QUERY, variables: { ids: slice } })
        });
      } catch (error) {
        if (attempt >= 3) throw error;
        await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
        continue;
      }
      if (response.status === 429 || response.status >= 500) {
        if (attempt >= 3) throw new Error(`AniList ${response.status}`);
        const wait = Number(response.headers.get("retry-after") || attempt * 2);
        await new Promise((resolve) => setTimeout(resolve, wait * 1000));
        continue;
      }
      if (!response.ok) throw new Error(`AniList ${response.status}`);
      const json = await response.json();
      if (json.errors) throw new Error(JSON.stringify(json.errors).slice(0, 400));
      for (const media of json.data.Page.media) found.set(media.id, media);
      await new Promise((resolve) => setTimeout(resolve, 700));
      break;
    }
  }
  return found;
}

function worthAdding(node) {
  if (!node || node.type !== "ANIME" || node.isAdult) return false;
  if (!node.format || node.format === "MUSIC") return false;
  return true;
}

const catalog = JSON.parse(readFileSync("src/data/franchises.json", "utf8"));
const known = new Set();
for (const franchise of catalog.franchises) {
  for (const entry of franchise.entries) known.add(entry.anilistId);
}

const media = await fetchIds([...known]);
const changes = [];

for (const franchise of catalog.franchises) {
  let franchiseChanged = false;
  for (const entry of franchise.entries) {
    if (entry.tags?.includes("filler")) continue;
    const fresh = media.get(entry.anilistId);
    if (!fresh) continue;
    const patch = catalogPatch(fresh);
    const fields = ["episodes", "episodesListed", "durationMin", "runtimeMin", "status", "start", "end", "romaji", "malId", "anilistUrl", "malUrl"];
    for (const field of fields) {
      const before = entry[field] ?? null;
      let after = patch[field] ?? null;
      if ((field === "start" || field === "end") && typeof before === "string") {
        after = keepRicherDate(before, after);
      }
      if ((field === "episodes" || field === "episodesListed" || field === "runtimeMin") && after == null && before != null && (entry.status === "RELEASING" || patch.status === "RELEASING")) {
        continue;
      }
      if (before !== after) {
        changes.push(`${franchise.name}: ${entry.title} ${field} ${before ?? "none"} → ${after ?? "none"}`);
        entry[field] = patch[field];
        franchiseChanged = true;
      }
    }
    const countChanged = changes.some((line) => line.includes(entry.title) && (line.includes("episodes") || line.includes("status")));
    if (countChanged && patch.airingNote !== (entry.airingNote ?? null)) {
      entry.airingNote = patch.airingNote;
      franchiseChanged = true;
    }
    if (entry.format !== fresh.format) {
      changes.push(`${franchise.name}: ${entry.title} format ${entry.format} → ${fresh.format}`);
      entry.format = fresh.format;
      franchiseChanged = true;
    }
  }

  const incoming = [];
  for (const entry of franchise.entries) {
    const fresh = media.get(entry.anilistId);
    for (const edge of fresh?.relations?.edges || []) {
      if (!ALLOWED.has(edge.relationType) || !worthAdding(edge.node) || known.has(edge.node.id)) continue;
      incoming.push({ edge, parent: entry });
      known.add(edge.node.id);
    }
  }
  if (incoming.length) {
    const details = await fetchIds(incoming.map((item) => item.edge.node.id));
    let extra = franchise.entries.filter((entry) => entry.unreviewed).length;
    for (const item of incoming) {
      const full = details.get(item.edge.node.id) || item.edge.node;
      if (full.isAdult) continue;
      const startYear = full.startDate?.year || null;
      const currentYear = Number(TODAY.slice(0, 4));
      const isNew = full.status === "RELEASING" || full.status === "NOT_YET_RELEASED" || (startYear != null && startYear >= currentYear);
      if (!isNew) continue;
      const duration = full.duration ?? null;
      const episodes = full.episodes ?? null;
      const start = dateOf(full.startDate);
      if (!episodes && !duration && !start) continue;
      if ((full.format === "SPECIAL" || full.format === "TV_SHORT") && duration != null && duration < 15) continue;
      const patch = full.episodes || full.duration || full.status ? catalogPatch({ ...full, relations: { edges: [] }, startDate: full.startDate, endDate: full.endDate, nextAiringEpisode: full.nextAiringEpisode }) : null;
      extra += 1;
      const title = full.title?.english || full.title?.romaji || item.edge.node.title.romaji;
      franchise.entries.push({
        id: `auto-${full.id}`,
        title,
        romaji: full.title?.romaji || title,
        format: full.format ?? null,
        episodes: patch?.episodes ?? null,
        episodesListed: patch?.episodesListed ?? null,
        durationMin: patch?.durationMin ?? duration,
        runtimeMin: patch?.runtimeMin ?? null,
        status: full.status ?? null,
        start: patch?.start ?? start,
        end: patch?.end ?? dateOf(full.endDate),
        anilistId: full.id,
        malId: full.idMal ?? null,
        anilistUrl: full.siteUrl || `https://anilist.co/anime/${full.id}`,
        malUrl: full.idMal ? `https://myanimelist.net/anime/${full.idMal}` : null,
        views: ["complete"],
        tags: ["unreviewed"],
        fillerVerified: false,
        order: { essential: null, complete: 1000 + extra, extras: null },
        note: `AniList lists this as a ${item.edge.relationType.toLowerCase().replaceAll("_", " ")} of ${item.parent.title}. The catalog sync added it on ${TODAY}. It has no Essential rank.`,
        unreviewed: true,
        airingNote: patch?.airingNote ?? null
      });
      changes.push(`${franchise.name}: added ${title} as not reviewed (${item.edge.relationType})`);
      franchiseChanged = true;
    }
  }
  if (franchiseChanged) franchise.updated = TODAY;
}

if (changes.length === 0) {
  console.log("No catalog changes.");
  process.exit(0);
}

catalog.generatedAt = TODAY;
writeFileSync("src/data/franchises.json", JSON.stringify(catalog, null, 2) + "\n");
const changelog = JSON.parse(readFileSync("data/changelog.json", "utf8"));
changelog.unshift({ date: TODAY, summary: changes.slice(0, 12).join("; ") });
writeFileSync("data/changelog.json", JSON.stringify(changelog, null, 2) + "\n");
const snapshot = [...media.values()].map((item) => ({
  id: item.id,
  malId: item.idMal,
  romaji: item.title.romaji,
  english: item.title.english,
  format: item.format,
  episodes: item.episodes,
  duration: item.duration,
  status: item.status,
  start: dateOf(item.startDate),
  end: dateOf(item.endDate),
  url: item.siteUrl
}));
writeFileSync("data/anilist-snapshot.json", JSON.stringify(snapshot, null, 2) + "\n");
console.log(changes.join("\n"));
