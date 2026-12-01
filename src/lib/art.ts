import artwork from "../data/artwork.json";

export interface Art {
  cover: string | null;
  banner: string | null;
  color: string | null;
}

const map = artwork.art as Record<string, Art>;

export function artFor(anilistId: number | null | undefined): Art | null {
  if (!anilistId) return null;
  return map[String(anilistId)] ?? null;
}

export function franchiseArt(entries: { anilistId: number | null; views: string[]; unreviewed?: boolean }[]): Art | null {
  const preferred = entries.find((entry) => entry.views.includes("essential") && !entry.unreviewed && artFor(entry.anilistId)?.banner);
  const fallback = entries.find((entry) => artFor(entry.anilistId)?.banner || artFor(entry.anilistId)?.cover);
  return artFor((preferred ?? fallback)?.anilistId);
}
