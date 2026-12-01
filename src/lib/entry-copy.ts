import type { Entry, Franchise } from "./types";
import { formatDate, formatFormat, formatRuntime, formatStatus } from "./format";
import { neighbors, placedEntries, type ViewName } from "./catalog";

export interface EntryCopy {
  title: string;
  description: string;
  paragraphs: string[];
  faqs: { q: string; a: string }[];
  essential: ReturnType<typeof neighbors>;
  complete: ReturnType<typeof neighbors>;
  extras: ReturnType<typeof neighbors>;
}

function placementSentence(viewLabel: string, list: Entry[], entry: Entry): string | null {
  const spot = neighbors(list, entry);
  if (!spot) return null;
  const prev = spot.prev ? `Watch ${spot.prev.title} before it.` : "Nothing on this list comes before it.";
  const next = spot.next ? `${spot.next.title} comes next.` : "Nothing on this list comes after it.";
  return `On the ${viewLabel} list it is ${spot.index + 1} of ${list.length}. ${prev} ${next}`;
}

function sameNeighbors(a: ReturnType<typeof neighbors>, b: ReturnType<typeof neighbors>): boolean {
  if (!a || !b) return false;
  return a.prev?.id === b.prev?.id && a.next?.id === b.next?.id;
}

function catalogSentence(entry: Entry): string {
  const bits = [
    `AniList lists it as ${formatFormat(entry.format).toLowerCase()}`,
    formatStatus(entry.status).toLowerCase()
  ];
  if (entry.episodes != null) {
    const listed =
      entry.episodesListed && entry.episodesListed !== entry.episodes
        ? `${entry.episodes} episodes already behind the next scheduled slot, out of ${entry.episodesListed} listed`
        : `${entry.episodes} episode${entry.episodes === 1 ? "" : "s"}`;
    bits.push(listed);
  }
  const runtime = formatRuntime(entry.runtimeMin);
  if (runtime) bits.push(`about ${runtime}`);
  const start = formatDate(entry.start);
  const end = formatDate(entry.end);
  if (start && end && start !== end) bits.push(`${start} to ${end}`);
  else if (start) bits.push(start);
  return `${bits.join(", ")}.`;
}

export function buildEntryCopy(franchise: Franchise, entry: Entry): EntryCopy {
  const essentialList = placedEntries(franchise, "essential");
  const completeList = placedEntries(franchise, "complete");
  const extrasList = placedEntries(franchise, "extras");
  const essential = neighbors(essentialList, entry);
  const complete = neighbors(completeList, entry);
  const extras = neighbors(extrasList, entry);
  const paragraphs: string[] = [];
  const faqs: { q: string; a: string }[] = [];

  if (entry.unreviewed) {
    paragraphs.push(
      `${entry.title} is part of the ${franchise.name} catalog, and StartAnime has not given it an Essential rank. ${entry.note} This page does not guess where a first-time viewer should put it.`
    );
    paragraphs.push(
      `${catalogSentence(entry)} ${entry.airingNote ?? ""}`.trim()
    );
    paragraphs.push(
      `It is listed with the other not-reviewed titles on the ${franchise.name} page. The Essential path is unchanged. A later edit can place it; the catalog sync is not allowed to invent that rank.`
    );
    if (entry.romaji && entry.romaji !== entry.title) {
      paragraphs.push(`The AniList title is ${entry.romaji}.`);
    }
    paragraphs.push(
      `${franchise.name} on this site: ${franchise.dek} ${entry.title} stays off that Essential choice until a person reviews it.`
    );
    faqs.push({
      q: `Is ${entry.title} on the Essential path?`,
      a: `No. It is marked newly added, and the watch order has not been reviewed. Use the ${franchise.name} Essential list and leave this title until it has a reviewed place.`
    });
    return {
      title: `${entry.title}: Newly Added, Order Not Reviewed`,
      description: `${entry.title} is in the ${franchise.name} catalog without an Essential rank. ${entry.note}`.slice(0, 160),
      paragraphs,
      faqs,
      essential,
      complete,
      extras
    };
  }

  const role = entry.views.includes("essential")
    ? `It is on the Essential path for ${franchise.name}.`
    : `It is not on the Essential path for ${franchise.name}.`;
  paragraphs.push(`${entry.note} ${role}`.trim());
  if (entry.romaji && entry.romaji !== entry.title) {
    paragraphs.push(`AniList's title for this row is ${entry.romaji}.`);
  }

  const essentialLine = placementSentence("Essential", essentialList, entry);
  const completeLine = placementSentence("Complete", completeList, entry);
  const extrasLine = placementSentence("Movies and extras", extrasList, entry);
  if (essentialLine) paragraphs.push(essentialLine);
  if (completeLine && !sameNeighbors(essential, complete)) paragraphs.push(completeLine);
  else if (completeLine && essentialLine) {
    paragraphs.push("The Complete list keeps the same previous and next entries for this title.");
  } else if (completeLine) paragraphs.push(completeLine);
  if (extrasLine && !entry.views.includes("essential")) paragraphs.push(extrasLine);
  else if (extrasLine && entry.views.includes("essential")) {
    paragraphs.push("The same title is also on the movies and extras list, because it is a film or a special, not because you watch it twice.");
  }

  paragraphs.push(`${catalogSentence(entry)} ${entry.airingNote ?? ""}`.trim());

  if (entry.tags.includes("optional")) {
    paragraphs.push("The optional tag means you can finish the Essential path without it.");
  }
  if (entry.tags.includes("recap")) {
    paragraphs.push("The recap tag means this is another cut of material already listed, not a new chapter you have to add.");
  }
  if (entry.tags.includes("filler")) {
    const verified = entry.fillerVerified
      ? "The filler tag on this row is tied to a cited source."
      : "The filler tag on this row is not fully verified. Do not treat the runtime as a confirmed skip list.";
    paragraphs.push(verified);
  }
  paragraphs.push(
    `${franchise.name} on this site: ${franchise.dek} This page is only where ${entry.title} sits inside that choice, not a second full list.`
  );

  if (essential?.prev) {
    faqs.push({
      q: `What should I watch before ${entry.title}?`,
      a: `On the Essential path, watch ${essential.prev.title} immediately before it.${essential.next ? ` ${essential.next.title} follows.` : ""}`
    });
  } else if (!entry.views.includes("essential")) {
    faqs.push({
      q: `Do I need ${entry.title} for the Essential path?`,
      a: `No. ${entry.note}`
    });
  }

  const description = paragraphs[0].slice(0, 155);
  return {
    title: `${entry.title} Watch Order: Where It Fits`,
    description,
    paragraphs,
    faqs,
    essential,
    complete,
    extras
  };
}

export function wordCount(copy: EntryCopy): number {
  return copy.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
}

export function viewLabel(view: ViewName): string {
  if (view === "essential") return "Essential";
  if (view === "complete") return "Complete";
  return "Movies and extras";
}
