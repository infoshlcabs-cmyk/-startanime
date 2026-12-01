import catalog from "../data/franchises.json";
import kept from "../../data/kept-pages.json";
import type { Entry, Franchise } from "./types";

const keptIds = new Set(kept.pages);

export const franchises = catalog.franchises as Franchise[];
export const generatedAt = catalog.generatedAt;

export function franchiseBySlug(slug: string): Franchise | undefined {
  return franchises.find((franchise) => franchise.slug === slug);
}

export function entryById(id: string): { franchise: Franchise; entry: Entry } | undefined {
  for (const franchise of franchises) {
    const entry = franchise.entries.find((item) => item.id === id);
    if (entry) return { franchise, entry };
  }
  return undefined;
}

export type ViewName = "essential" | "complete" | "extras";

export function placedEntries(franchise: Franchise, view: ViewName): Entry[] {
  return franchise.entries
    .filter((entry) => entry.views.includes(view) && !entry.unreviewed)
    .sort((a, b) => (a.order[view] || 0) - (b.order[view] || 0));
}

export function neighbors(list: Entry[], entry: Entry): { index: number; prev?: Entry; next?: Entry } | null {
  const index = list.findIndex((item) => item.id === entry.id);
  if (index < 0) return null;
  return { index, prev: list[index - 1], next: list[index + 1] };
}

export function entryPath(franchise: Franchise, entry: Entry): string {
  if (keptIds.has(entry.id)) return `/watch-order/${franchise.slug}/${entry.id}/`;
  return `/watch-order/${franchise.slug}/#${entry.id}`;
}
