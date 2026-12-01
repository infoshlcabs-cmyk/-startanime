export interface Entry {
  id: string;
  title: string;
  romaji: string;
  format: string | null;
  episodes: number | null;
  episodesListed: number | null;
  durationMin: number | null;
  runtimeMin: number | null;
  status: string | null;
  start: string | null;
  end: string | null;
  anilistId: number;
  malId: number | null;
  anilistUrl: string;
  malUrl: string | null;
  views: string[];
  tags: string[];
  fillerVerified: boolean;
  order: { essential: number | null; complete: number | null; extras: number | null };
  note: string;
  unreviewed: boolean;
  airingNote: string | null;
}

export interface Source {
  name: string;
  url: string;
  usedFor: string;
}

export interface Franchise {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  dek: string;
  updated: string;
  explainer: string[];
  viewNotes: { essential: string; complete: string; extras: string };
  faqs: { q: string; a: string }[];
  sources: Source[];
  entries: Entry[];
}

export interface CatalogFile {
  generatedAt: string;
  source: string;
  franchises: Franchise[];
}
