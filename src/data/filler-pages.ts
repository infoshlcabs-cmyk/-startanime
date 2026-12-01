export const fillerPages = {
  naruto: {
    h1: "Naruto filler list",
    description:
      "Naruto filler list: 90 of 220 episodes, and 203 of 500 Shippuden episodes, from Anime Filler List. Mixed episodes are not in the skip count.",
    lead: "Skip 90 episodes of Naruto and 203 of Shippuden if you are following Anime Filler List's filler label. At 23 minutes each, that is about 34 and a half hours, then about 78 hours. Keep the mixed episodes. They are a separate label because the list says they still contain manga scenes."
  },
  "one-piece": {
    h1: "One Piece filler list",
    description:
      "One Piece filler list: 94 episodes marked filler by Anime Filler List through episode 1168, updated 28 June 2026. Episodes 1169–1180 are not classified.",
    lead: "Anime Filler List marks 94 One Piece episodes as filler, about 37 and a half hours at 24 minutes. The page was updated 28 June 2026 and classifies the show through episode 1168. Episodes 1169–1180 are not on that list, so this page does not call them filler or canon."
  },
  bleach: {
    h1: "Bleach filler list",
    description:
      "Bleach filler list: 163 of 366 episodes in the 2004 series, from Anime Filler List, updated 26 October 2026. After episode 366, watch Thousand-Year Blood War.",
    lead: "Skip 163 episodes of the 2004 Bleach series if you follow Anime Filler List's filler label. That is about 65 hours at 24 minutes. After episode 366, the next thing on this site is Thousand-Year Blood War, not another filler block and not a movie."
  }
} as const;

export const fillerFaqs = {
  naruto: [
    {
      q: "How many Naruto episodes are filler?",
      a: "Anime Filler List, updated 14 April 2024, marks 90 of 220 Naruto episodes as filler. Another 56 are mixed, and 74 are manga canon."
    },
    {
      q: "How many Shippuden episodes are filler?",
      a: "The same site, updated 3 September 2024, marks 203 of 500 Shippuden episodes as filler. 64 are mixed, 232 are manga canon, and episode 28 is the one episode they label anime canon."
    },
    {
      q: "Should I skip mixed Naruto episodes?",
      a: "Not if you want the manga scenes. Anime Filler List keeps mixed episodes out of the filler total because they combine manga material with anime-original scenes. Shippuden episodes 1–19 are mixed, including the start of the Kazekage rescue."
    },
    {
      q: "Does this filler list include Boruto?",
      a: "No. Boruto is a separate series. This page covers the 220-episode Naruto series and the 500-episode Shippuden series only."
    },
    {
      q: "Do the filler hours sit on top of the series?",
      a: "No. The 90 and 203 episodes are inside the 220 and 500. The hour totals are what you skip, not extra runtime added to the checkbox."
    }
  ],
  "one-piece": [
    {
      q: "How many One Piece episodes are filler?",
      a: "Anime Filler List, updated 28 June 2026, marks 94 episodes as filler through episode 1168. It also marks 43 as mixed and 21 as anime canon. Episodes 1169–1180 are not classified on that page."
    },
    {
      q: "Is the Marine fortress block optional?",
      a: "Episodes 196–206 are labeled filler. Anime Filler List titles them from “A State of Emergency Is Issued! A Notorious Pirate Ship Has Infiltrated!” through “Farewell, Marine Fortress! The Last Battle for Escape!” The page does not mark that block as an exception to the filler label."
    },
    {
      q: "Are the movie special episodes filler?",
      a: "Episodes 426–429 are labeled filler. Their titles on Anime Filler List call them special presentations related to a movie, including “A Gold Lion's Ambition on the Move!” and “Little East Blue in Danger!” That is not an instruction to pause the television series at a numbered episode for a film."
    }
  ],
  bleach: [
    {
      q: "How many Bleach episodes are filler?",
      a: "Anime Filler List, updated 26 October 2026, marks 163 of the 366 episodes in the 2004 series as filler. 41 are mixed and 162 are manga canon."
    },
    {
      q: "What should I watch after Bleach episode 366?",
      a: "Thousand-Year Blood War, in the order AniList splits it: 13 episodes, then 13, then 14, then 10. It is not part of this filler list."
    },
    {
      q: "Which Bleach stretches are the long filler blocks?",
      a: "The longest filler runs on the Anime Filler List table are 64–108, 168–189, 228–266, and 311–341."
    },
    {
      q: "Is there a filler list for Thousand-Year Blood War?",
      a: "No. This page is the 2004 series only. After episode 366, the watch order continues with the four Thousand-Year Blood War parts, which are finished."
    }
  ]
} as const;
