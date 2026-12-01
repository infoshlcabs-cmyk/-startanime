import { writeFileSync } from "node:fs";

const searches = [
  "Fate/stay night",
  "Fate/Zero",
  "Fate/stay night: Unlimited Blade Works",
  "Fate/stay night: Heaven's Feel",
  "Fate/Apocrypha",
  "Fate/Extra Last Encore",
  "Fate/Grand Order",
  "Lord El-Melloi II",
  "Fate/kaleid liner Prisma Illya",
  "Fate/strange Fake",
  "Emiya-san Chi no Kyou no Gohan",
  "Carnival Phantasm",
  "Bakemonogatari",
  "Nisemonogatari",
  "Nekomonogatari",
  "Monogatari Series: Second Season",
  "Hanamonogatari",
  "Tsukimonogatari",
  "Owarimonogatari",
  "Koyomimonogatari",
  "Kizumonogatari",
  "Zoku Owarimonogatari",
  "Monogatari Series: Off & Monster Season",
  "Toaru Majutsu no Index",
  "Toaru Kagaku no Railgun",
  "Toaru Majutsu no Index Movie",
  "Toaru Kagaku no Accelerator",
  "Toaru Anbu no Item",
  "Naruto",
  "Boruto",
  "One Piece",
  "Dragon Ball",
  "Dragon Ball Z",
  "Dragon Ball Kai",
  "Dragon Ball Super",
  "Dragon Ball Daima",
  "Dragon Ball GT",
  "Bleach",
  "JoJo no Kimyou na Bouken",
  "Steel Ball Run"
];

const query = `query ($search: String) {
  Page(page: 1, perPage: 25) {
    media(search: $search, type: ANIME, sort: SEARCH_MATCH) {
      id
      idMal
      title { romaji english }
      format
      episodes
      duration
      status
      seasonYear
      popularity
      startDate { year month day }
      endDate { year month day }
      siteUrl
      isAdult
    }
  }
}`;

function dateOf(d) {
  if (!d || !d.year) return "";
  const m = String(d.month || 1).padStart(2, "0");
  const day = String(d.day || 1).padStart(2, "0");
  return `${d.year}-${m}-${day}`;
}

async function searchOne(search) {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "StartAnimeCatalog/1.0 (watch-order tracker; contact: infoshlcabs@gmail.com)"
    },
    body: JSON.stringify({ query, variables: { search } })
  });
  if (res.status === 429) {
    const wait = Number(res.headers.get("retry-after") || 3);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return searchOne(search);
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${search}: ${text.slice(0, 300)}`);
  }
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors).slice(0, 400));
  return json.data.Page.media.filter((m) => !m.isAdult);
}

const all = new Map();
for (const search of searches) {
  const media = await searchOne(search);
  console.log(`\n## ${search}`);
  for (const m of media) {
    all.set(m.id, m);
    const en = m.title.english ? ` | ${m.title.english}` : "";
    console.log(
      `${m.id}\t${m.format}\t${m.episodes ?? "-"}eps\t${m.duration ?? "-"}m\t${m.status}\t${m.seasonYear ?? "-"}\t${dateOf(m.startDate)}\t${m.title.romaji}${en}`
    );
  }
  await new Promise((r) => setTimeout(r, 400));
}

const slim = [...all.values()].map((m) => ({
  id: m.id,
  malId: m.idMal,
  romaji: m.title.romaji,
  english: m.title.english,
  format: m.format,
  episodes: m.episodes,
  duration: m.duration,
  status: m.status,
  seasonYear: m.seasonYear,
  popularity: m.popularity,
  start: dateOf(m.startDate),
  end: dateOf(m.endDate),
  url: m.siteUrl
}));
writeFileSync("/tmp/anilist-media.json", JSON.stringify(slim, null, 2));
console.log(`\nSaved ${slim.length} titles`);
