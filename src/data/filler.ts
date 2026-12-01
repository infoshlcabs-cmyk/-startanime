export interface FillerBlock {
  franchise: string;
  seriesEntryId: string;
  id: string;
  title: string;
  ranges: [number, number][];
  minutesEach: number;
  sourceName: string;
  sourceUrl: string;
  sourceUpdated: string;
  sourceScope: string;
}

export const fillerBlocks: FillerBlock[] = [
  {
    franchise: "naruto",
    seriesEntryId: "naruto-tv",
    id: "naruto-filler-list",
    title: "Naruto episodes marked filler",
    ranges: [
      [26, 26],
      [97, 97],
      [101, 106],
      [136, 140],
      [143, 219]
    ],
    minutesEach: 23,
    sourceName: "Anime Filler List: Naruto",
    sourceUrl: "https://www.animefillerlist.com/shows/naruto",
    sourceUpdated: "14 April 2024",
    sourceScope: "All 220 episodes. The page calls 90 of them filler."
  },
  {
    franchise: "naruto",
    seriesEntryId: "naruto-shippuden",
    id: "naruto-shippuden-filler-list",
    title: "Shippuden episodes marked filler",
    ranges: [
      [57, 71],
      [91, 112],
      [144, 151],
      [170, 171],
      [176, 196],
      [223, 242],
      [257, 260],
      [271, 271],
      [279, 281],
      [284, 295],
      [303, 320],
      [347, 361],
      [376, 377],
      [388, 390],
      [394, 413],
      [416, 417],
      [422, 423],
      [427, 450],
      [464, 468],
      [480, 483]
    ],
    minutesEach: 23,
    sourceName: "Anime Filler List: Naruto Shippuden",
    sourceUrl: "https://www.animefillerlist.com/shows/naruto-shippuden",
    sourceUpdated: "3 September 2024",
    sourceScope: "All 500 episodes. The page calls 203 of them filler."
  },
  {
    franchise: "one-piece",
    seriesEntryId: "op-tv",
    id: "op-filler-list",
    title: "One Piece episodes marked filler",
    ranges: [
      [54, 60],
      [98, 99],
      [102, 102],
      [131, 143],
      [196, 206],
      [220, 225],
      [279, 283],
      [291, 292],
      [303, 303],
      [317, 319],
      [326, 336],
      [382, 384],
      [406, 407],
      [426, 429],
      [457, 458],
      [492, 492],
      [542, 542],
      [575, 578],
      [590, 590],
      [626, 627],
      [747, 750],
      [780, 782],
      [895, 896],
      [907, 907],
      [1029, 1030]
    ],
    minutesEach: 24,
    sourceName: "Anime Filler List: One Piece",
    sourceUrl: "https://www.animefillerlist.com/shows/one-piece",
    sourceUpdated: "28 June 2026",
    sourceScope:
      "Their quick list was current through episode 1168. Episodes 1169–1180, which AniList had already scheduled by 1 December 2026, are not classified here."
  },
  {
    franchise: "bleach",
    seriesEntryId: "bleach-tv",
    id: "bleach-filler-list",
    title: "Bleach episodes marked filler",
    ranges: [
      [33, 33],
      [50, 50],
      [64, 108],
      [128, 137],
      [147, 149],
      [168, 189],
      [204, 205],
      [213, 214],
      [228, 266],
      [287, 287],
      [298, 299],
      [303, 305],
      [311, 341],
      [355, 355]
    ],
    minutesEach: 24,
    sourceName: "Anime Filler List: Bleach",
    sourceUrl: "https://www.animefillerlist.com/shows/bleach",
    sourceUpdated: "26 October 2026",
    sourceScope: "All 366 episodes of the 2004 series. Thousand-Year Blood War is not in that list."
  }
];

export function rangeCount(ranges: [number, number][]): number {
  return ranges.reduce((sum, [start, end]) => sum + (end - start + 1), 0);
}

export function rangeLabel(ranges: [number, number][]): string {
  return ranges
    .map(([start, end]) => (start === end ? String(start) : `${start}–${end}`))
    .join(", ");
}
