import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const UPDATED = "2026-12-01";
const media = new Map(
  JSON.parse(readFileSync("/tmp/anilist-media.json", "utf8")).map((item) => [item.id, item])
);

for (const extra of [
  {
    id: 103276,
    malId: null,
    romaji: "Fate/Grand Order: Shinsei Entaku Ryouiki Camelot - Wandering; Agateram",
    english: "Fate/Grand Order Divine Realm of the Round Table: Camelot - Wandering; Agateram",
    format: "MOVIE",
    episodes: 1,
    duration: 89,
    status: "FINISHED",
    seasonYear: 2020,
    start: "2020",
    end: "2020",
    url: "https://anilist.co/anime/103276"
  },
  {
    id: 103277,
    malId: null,
    romaji: "Fate/Grand Order: Shinsei Entaku Ryouiki Camelot - Paladin; Agateram",
    english: "Fate/Grand Order Divine Realm of the Round Table: Camelot - Paladin; Agateram",
    format: "MOVIE",
    episodes: 1,
    duration: 96,
    status: "FINISHED",
    seasonYear: 2021,
    start: "2021",
    end: "2021",
    url: "https://anilist.co/anime/103277"
  }
]) {
  media.set(extra.id, extra);
}

const AIRING = {
  21: { nextEpisode: 1181, airingAt: 1798985760 },
  206814: { nextEpisode: 9, airingAt: Date.parse("2026-12-06T14:15:00Z") / 1000 },
  186742: { nextEpisode: 9, airingAt: Date.parse("2026-12-04T13:30:00Z") / 1000 },
  210482: { nextEpisode: 11, airingAt: Date.parse("2026-12-04T08:00:00Z") / 1000 }
};

const now = Date.parse("2026-12-01T05:00:00Z");

function when(unix) {
  return new Date(unix * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

function makeEntry(def) {
  const item = media.get(def.anilistId);
  if (!item) throw new Error(`Missing AniList ${def.anilistId} for ${def.id}`);
  const air = AIRING[def.anilistId];
  let episodes = item.episodes ?? null;
  let episodesListed = null;
  let airingNote = null;
  if (item.status === "NOT_YET_RELEASED") {
    const announced = item.episodes
    ? `${item.episodes} ${item.episodes === 1 ? "episode is" : "episodes are"} listed as announced`
    : "No episode count is published yet";
    airingNote = `${announced}. Nothing has aired, so this row is left out of the time estimate.`;
    episodes = null;
  } else if (air && air.airingAt * 1000 > now) {
    const aired = air.nextEpisode - 1;
    if (item.episodes && item.episodes !== aired) episodesListed = item.episodes;
    episodes = aired;
    const length = item.duration ? ` at ${item.duration} minutes each` : "";
    airingNote = `AniList schedule checked 1 December 2026: the next episode is ${air.nextEpisode} at ${when(air.airingAt)}. This row counts ${aired} episode${aired === 1 ? "" : "s"} already behind that slot${length}.`;
  }
  const duration = item.duration ?? null;
  const runtimeMin = episodes && duration ? episodes * duration : item.format === "MOVIE" && duration ? duration : null;
  return {
    id: def.id,
    title: def.title,
    romaji: item.romaji,
    format: item.format ?? null,
    episodes,
    episodesListed,
    durationMin: duration,
    runtimeMin,
    status: item.status ?? null,
    start: item.start || null,
    end: item.end || null,
    anilistId: item.id,
    malId: item.malId ?? null,
    anilistUrl: item.url || `https://anilist.co/anime/${item.id}`,
    malUrl: item.malId ? `https://myanimelist.net/anime/${item.malId}` : null,
    views: def.views,
    tags: def.tags,
    fillerVerified: false,
    order: def.order,
    note: def.note || "",
    unreviewed: Boolean(def.unreviewed),
    airingNote
  };
}

const anilistSource = {
  name: "AniList",
  url: "https://anilist.co",
  usedFor: "Episode counts, durations, format, status, and air dates for the rows on this page, read 1 December 2026."
};

const E = ["essential", "complete"];
const X = ["essential", "complete", "extras"];
const C = ["complete"];
const M = ["extras"];
const CM = ["complete", "extras"];

function ord(essential = null, complete = null, extras = null) {
  return { essential, complete, extras };
}

const franchises = [
  {
    slug: "fate",
    name: "Fate",
    seoTitle: "Fate Watch Order: Where to Start + Full Path",
    description:
      "Fate watch order for a first viewing: Unlimited Blade Works, the Heaven's Feel films, then Fate/Zero, plus the wider release run and the films.",
    dek: "Route-first for the stay-night story. Zero is the prequel, not the only legal start.",
    explainer: [
      "Fate/stay night was a visual novel with three routes. The anime does not adapt them as one television season. The 2006 series mixes routes. The 2014 Unlimited Blade Works series adapts one route across two cours. The Heaven's Feel story is three films. Fate/Zero is a prequel that was animated earlier than those versions and gives away things the stay-night routes treat as discoveries.",
      "Essential on this page is route-first: Unlimited Blade Works season 1, season 2, the three Heaven's Feel films, then both cours of Fate/Zero. If you would rather see the war in story order, start with Fate/Zero and then come back to Unlimited Blade Works. Both starts are coherent. This page picks one and keeps the other visible as release order on Complete.",
      "Spin-offs do not continue the stay-night ending. Apocrypha, Extra, Lord El-Melloi II, Grand Order, Prisma Illya, and strange Fake are separate stories. They are on Complete or on the film list, not on Essential."
    ],
    viewNotes: {
      essential: "Unlimited Blade Works, then Heaven's Feel, then Fate/Zero. The 2006 series is not on this path.",
      complete: "Release order for the stay-night adaptations, then the larger Fate anime that is not a clip or a commercial.",
      extras: "Films and longer specials. Heaven's Feel is also on Essential, because those films are the route, not a side story."
    },
    faqs: [
      {
        q: "Should I start with Fate/Zero?",
        a: "You can. Zero is the prequel and it was produced before the 2014 series. Essential here starts with Unlimited Blade Works so Zero's reveals come after the stay-night routes. Complete lists Zero in the year it aired."
      },
      {
        q: "Is the 2006 Fate/stay night series required?",
        a: "No. It is a real adaptation, and it is on the Complete list, but it combines routes instead of telling one of them cleanly."
      },
      {
        q: "Do I watch the Unlimited Blade Works film or the series?",
        a: "Essential uses the 2014 television series, split by AniList into a 13-episode season and a 13-episode second season. The 2010 film is on the film list as an earlier version of that route."
      },
      {
        q: "Where does Fate/strange Fake go?",
        a: "After you care about Fate at all. It is not a sequel to Heaven's Feel. Whispers of Dawn is the special that comes before the 13-episode series. A follow-up is listed on AniList as not yet released and is not on Essential."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "fate-ubw-1", anilistId: 19603, title: "Fate/stay night: Unlimited Blade Works", views: E, tags: ["essential"], order: ord(10, 50), note: "First cour of the 2014 television route. AniList lists it as 13 episodes." },
      { id: "fate-ubw-2", anilistId: 20792, title: "Fate/stay night: Unlimited Blade Works Season 2", views: E, tags: ["essential"], order: ord(20, 60), note: "Second cour. Watch it right after season 1." },
      { id: "fate-hf-1", anilistId: 20791, title: "Fate/stay night: Heaven's Feel I. presage flower", views: X, tags: ["essential"], order: ord(30, 70, 30), note: "First of the three Heaven's Feel films." },
      { id: "fate-hf-2", anilistId: 21718, title: "Fate/stay night: Heaven's Feel II. lost butterfly", views: X, tags: ["essential"], order: ord(40, 110, 40), note: "Second Heaven's Feel film." },
      { id: "fate-hf-3", anilistId: 21719, title: "Fate/stay night: Heaven's Feel III. spring song", views: X, tags: ["essential"], order: ord(50, 140, 50), note: "Third Heaven's Feel film." },
      { id: "fate-zero-1", anilistId: 10087, title: "Fate/Zero", views: E, tags: ["essential"], order: ord(60, 30), note: "Prequel. Essential places both Zero cours after Heaven's Feel. Complete places them in 2011, when they aired." },
      { id: "fate-zero-2", anilistId: 11741, title: "Fate/Zero Season 2", views: E, tags: ["essential"], order: ord(70, 40), note: "Second cour of Fate/Zero." },
      { id: "fate-2006", anilistId: 356, title: "Fate/stay night (2006)", views: C, tags: ["optional"], order: ord(null, 10), note: "The 2006 television series mixes more than one route. It is not the default start." },
      { id: "fate-ubw-movie", anilistId: 6922, title: "Fate/stay night: Unlimited Blade Works (2010 film)", views: CM, tags: ["optional"], order: ord(null, 20, 10), note: "Earlier film of the Unlimited Blade Works route. Essential uses the television series instead." },
      { id: "fate-sunny-day", anilistId: 21318, title: "Unlimited Blade Works: sunny day", views: M, tags: ["optional"], order: ord(null, null, 20), note: "A short alternate-ending special, 10 minutes on AniList. Not required." },
      { id: "fate-apo", anilistId: 98035, title: "Fate/Apocrypha", views: C, tags: ["optional"], order: ord(null, 80), note: "A separate war, not a sequel to stay night." },
      { id: "fate-extra", anilistId: 21717, title: "Fate/EXTRA Last Encore", views: C, tags: ["optional"], order: ord(null, 90), note: "Adapts the Fate/Extra setting, not the stay-night routes." },
      { id: "fate-melloi-pre", anilistId: 106862, title: "Lord El-Melloi II's Case Files: a grave keeper, a cat, and a mage", views: CM, tags: ["optional"], order: ord(null, 100, 60), note: "Special that sits with the Case Files series." },
      { id: "fate-melloi", anilistId: 106918, title: "Lord El-Melloi II's Case Files", views: C, tags: ["optional"], order: ord(null, 120), note: "Thirteen television episodes. A mage-craft mystery, not a Holy Grail War retread." },
      { id: "fate-melloi-special", anilistId: 136344, title: "Lord El-Melloi II's Case Files special episode", views: CM, tags: ["optional"], order: ord(null, 150, 70), note: "Later Case Files special, listed by AniList at 53 minutes." },
      { id: "fate-fgo-first", anilistId: 97815, title: "Fate/Grand Order: First Order", views: CM, tags: ["optional"], order: ord(null, 45, 80), note: "Opening special for the Grand Order anime. AniList lists it as 74 minutes." },
      { id: "fate-camelot-1", anilistId: 103276, title: "Fate/Grand Order: Camelot — Wandering; Agateram", views: CM, tags: ["optional"], order: ord(null, 125, 90), note: "First Camelot film." },
      { id: "fate-camelot-2", anilistId: 103277, title: "Fate/Grand Order: Camelot — Paladin; Agateram", views: CM, tags: ["optional"], order: ord(null, 130, 100), note: "Second Camelot film. Watch it after the first." },
      { id: "fate-babylonia", anilistId: 103275, title: "Fate/Grand Order: Absolute Demonic Front Babylonia", views: C, tags: ["optional"], order: ord(null, 135), note: "Television series. You do not need it to finish Heaven's Feel." },
      { id: "fate-solomon", anilistId: 116756, title: "Fate/Grand Order: Grand Temple of Time Solomon", views: CM, tags: ["optional"], order: ord(null, 160, 110), note: "Film that follows the Grand Order television story. Not part of stay night." },
      { id: "fate-whispers", anilistId: 154966, title: "Fate/strange Fake: Whispers of Dawn", views: CM, tags: ["optional"], order: ord(null, 165, 120), note: "Special that comes before the strange Fake series." },
      { id: "fate-fake", anilistId: 166617, title: "Fate/strange Fake", views: C, tags: ["optional"], order: ord(null, 170), note: "Thirteen television episodes, finished in 2026 on the AniList dates. A different story from stay night." },
      { id: "fate-illya", anilistId: 14829, title: "Fate/kaleid liner Prisma Illya", views: C, tags: ["optional"], order: ord(null, 175), note: "Magical-girl spin-off. Seasons are in air order on this list." },
      { id: "fate-illya-2", anilistId: 20467, title: "Prisma Illya 2wei!", views: C, tags: ["optional"], order: ord(null, 180), note: "Second Prisma Illya television season." },
      { id: "fate-illya-herz", anilistId: 20845, title: "Prisma Illya 2wei Herz!", views: C, tags: ["optional"], order: ord(null, 185), note: "Continuation of 2wei." },
      { id: "fate-illya-3", anilistId: 21379, title: "Prisma Illya 3rei!!", views: C, tags: ["optional"], order: ord(null, 190), note: "Later Prisma Illya television season." },
      { id: "fate-illya-vow", anilistId: 97757, title: "Prisma Illya: Vow in the Snow", views: CM, tags: ["optional"], order: ord(null, 195, 130), note: "Film in the Prisma Illya line." },
      { id: "fate-illya-licht", anilistId: 118743, title: "Prisma Illya: Licht Nameless Girl", views: CM, tags: ["optional"], order: ord(null, 200, 140), note: "Later Prisma Illya film." },
      { id: "fate-emiya", anilistId: 100855, title: "Today's Menu for the Emiya Family", views: M, tags: ["optional"], order: ord(null, null, 150), note: "A cooking series. It is not plot for the wars." },
      { id: "fate-carnival", anilistId: 10012, title: "Carnival Phantasm", views: M, tags: ["optional"], order: ord(null, null, 160), note: "A comedy crossover. Not a route." },
      { id: "fate-fake-2", anilistId: 209984, title: "Fate/strange Fake continuation", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "AniList lists a follow-up as not yet released. It is not placed on Essential." },
      { id: "fate-illya-finale", anilistId: 138511, title: "Prisma Illya FINALE", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 910), note: "Listed as not yet released. Not placed on Essential." }
    ]
  },
  {
    slug: "monogatari",
    name: "Monogatari",
    seoTitle: "Monogatari Watch Order: Where to Start + Full Path",
    description:
      "Monogatari watch order with the Kizumonogatari films after Bakemonogatari, plus the broadcast order and the films on their own.",
    dek: "Essential follows the novels' reveal order. Complete follows the order the anime actually came out.",
    explainer: [
      "Monogatari's argument is about order. Bakemonogatari is the start either way. Kizumonogatari is a prequel that explains how the first meeting happened, and the films came out in 2016 and 2017, long after the episodes that assume you have not seen them yet. Hanamonogatari aired in the middle of the Second Season broadcast and is set later.",
      "Essential here puts the three Kizumonogatari films right after Bakemonogatari, then moves forward: Nisemonogatari, Nekomonogatari Black, Second Season, Hanamonogatari, Tsukimonogatari, Owarimonogatari, Koyomimonogatari, Owarimonogatari's second season, Zoku Owarimonogatari, then Off & Monster Season. That is the light-novel shape, not the broadcast shape.",
      "Complete uses release order, so the Kizumonogatari films sit after Koyomimonogatari. Koyomi Vamp, the later single-film recut of those three movies, is only on the extras list. A December 2026 Karen Ogre episode is scheduled and not reviewed onto Essential."
    ],
    viewNotes: {
      essential: "Bakemonogatari, then the three Kizumonogatari films, then the rest in novel-adjacent order.",
      complete: "The same shows in the order they were released. The films move later.",
      extras: "The three Kizumonogatari films, the Koyomi Vamp recut, and the short fairy-tale episode is not repeated here."
    },
    faqs: [
      {
        q: "Do I watch Kizumonogatari first?",
        a: "Not before Bakemonogatari. Essential places the three films immediately after Bakemonogatari. Broadcast order waits until 2016. Either is a known way to watch. This page's default is the earlier placement."
      },
      {
        q: "What is Koyomi Vamp?",
        a: "A later film that recuts the Kizumonogatari trilogy. It is tagged as a recap and left off Essential."
      },
      {
        q: "Where is Hanamonogatari?",
        a: "After Monogatari Series Second Season on both lists here. It aired during that season's broadcast and is set after it."
      },
      {
        q: "Is Off & Monster Season the ending?",
        a: "It is the latest finished season on this page, after Zoku Owarimonogatari. One more episode, Karen Ogre, is dated 31 December 2026 on AniList and is in the not-reviewed group."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "mono-bake", anilistId: 5081, title: "Bakemonogatari", views: E, tags: ["essential"], order: ord(10, 10), note: "Start here in both orders. AniList lists 15 episodes." },
      { id: "mono-kizu-1", anilistId: 9260, title: "Kizumonogatari Part 1: Tekketsu", views: X, tags: ["essential"], order: ord(20, 90, 10), note: "First Kizumonogatari film. Essential plays it after Bakemonogatari. It was released in 2016." },
      { id: "mono-kizu-2", anilistId: 21399, title: "Kizumonogatari Part 2: Nekketsu", views: X, tags: ["essential"], order: ord(30, 100, 20), note: "Second Kizumonogatari film." },
      { id: "mono-kizu-3", anilistId: 21400, title: "Kizumonogatari Part 3: Reiketsu", views: X, tags: ["essential"], order: ord(40, 110, 30), note: "Third Kizumonogatari film." },
      { id: "mono-nise", anilistId: 11597, title: "Nisemonogatari", views: E, tags: ["essential"], order: ord(50, 20), note: "Eleven episodes. Watch after the films on Essential, or directly after Bakemonogatari if you are using Complete." },
      { id: "mono-neko", anilistId: 15689, title: "Nekomonogatari Black", views: E, tags: ["essential"], order: ord(60, 30), note: "Four episodes on AniList." },
      { id: "mono-second", anilistId: 17074, title: "Monogatari Series Second Season", views: E, tags: ["essential"], order: ord(70, 40), note: "AniList lists this block as 26 episodes." },
      { id: "mono-hana", anilistId: 20593, title: "Hanamonogatari", views: E, tags: ["essential"], order: ord(80, 50), note: "Five episodes. Aired during the Second Season broadcast and set later, so both lists here put it after that season." },
      { id: "mono-tsuki", anilistId: 20918, title: "Tsukimonogatari", views: E, tags: ["essential"], order: ord(90, 60), note: "Four episodes." },
      { id: "mono-owari", anilistId: 21262, title: "Owarimonogatari", views: E, tags: ["essential"], order: ord(100, 70), note: "First Owarimonogatari season, 12 episodes on AniList." },
      { id: "mono-koyomi", anilistId: 21520, title: "Koyomimonogatari", views: E, tags: ["essential"], order: ord(110, 80), note: "Twelve shorter episodes." },
      { id: "mono-owari-2", anilistId: 21745, title: "Owarimonogatari Season 2", views: E, tags: ["essential"], order: ord(120, 120), note: "AniList title Owarimonogatari (Ge), 7 episodes." },
      { id: "mono-zoku", anilistId: 100815, title: "Zoku Owarimonogatari", views: E, tags: ["essential"], order: ord(130, 130), note: "Six episodes, listed as an OVA on AniList." },
      { id: "mono-off", anilistId: 173533, title: "Monogatari Series: Off & Monster Season", views: E, tags: ["essential"], order: ord(140, 140), note: "Fourteen episodes. Watch this after Zoku Owarimonogatari." },
      { id: "mono-fairy", anilistId: 180332, title: "Off & Monster Season: A Cruel Fairy Tale", views: E, tags: ["optional"], order: ord(150, 150), note: "A 13-minute story AniList lists separately, dated 17 August 2024, during Off & Monster Season. This page does not split that season. Watch the short with the season, not as a sequel to the finale." },
      { id: "mono-vamp", anilistId: 181970, title: "Kizumonogatari: Koyomi Vamp", views: M, tags: ["recap"], order: ord(null, null, 40), note: "One film that recuts the Kizumonogatari trilogy. Essential uses the three films instead." },
      { id: "mono-karen", anilistId: 195448, title: "Off & Monster Season: Karen Ogre", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "Scheduled on AniList for 31 December 2026. Not placed inside the finished season, and not on Essential." }
    ]
  },
  {
    slug: "toaru",
    name: "Toaru",
    seoTitle: "Toaru Watch Order: Where to Start + Full Path",
    description:
      "A Certain Magical Index and Railgun watch order: a simple newcomer path, release order, and the film, with new seasons kept off Essential until reviewed.",
    dek: "Index first on the default path. A strict timeline would move Railgun earlier and split the Sisters arc.",
    explainer: [
      "A Certain Magical Index and A Certain Scientific Railgun share Academy City and overlap in time. They were not broadcast as one interleaved show. Railgun's early seasons sit alongside the first Index season, and Railgun S covers the Sisters story that Index also tells.",
      "Essential here is a newcomer path, not a scene-by-scene timeline: Index, Index II, Railgun, Railgun S, the Endymion film, Index III, Accelerator, then Railgun T. A chronological cut would put Railgun before Index and would break Railgun S around the Sisters episodes. This page describes that disagreement and does not publish an episode-level interleave, because that cut is not sourced episode by episode here.",
      "Complete is release order. Toaru Anbu no Item is airing and Railgun's fourth season is not yet released. Both stay in the not-reviewed group instead of being inserted into Essential."
    ],
    viewNotes: {
      essential: "Index, then Index II, then the Railgun seasons around the film, then Accelerator and Railgun T.",
      complete: "The same reviewed shows in broadcast order. Index and Railgun alternate the way they aired.",
      extras: "The Endymion film and the longer Railgun OVA. Short promotional specials are not listed."
    },
    faqs: [
      {
        q: "Do I have to start with Railgun?",
        a: "No. Railgun is approachable, and a timeline-first watch often starts there. Essential starts with Index so the main novels' anime is the spine. Complete shows the year-by-year broadcast instead."
      },
      {
        q: "Where is the Sisters arc?",
        a: "Index tells it, and Railgun S tells it again from Misaka's side. Essential does not split Railgun S into halves. Watch Index and Index II before Railgun S on this path if you want the Index version first."
      },
      {
        q: "Is Accelerator its own show?",
        a: "Yes. It is on Essential after Index III and before Railgun T. It is not a replacement for either."
      },
      {
        q: "What about Item and Railgun season 4?",
        a: "Item has started airing. Railgun season 4 has no release date on AniList. Neither is on Essential. They are listed as not reviewed."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "toaru-index", anilistId: 4654, title: "A Certain Magical Index", views: E, tags: ["essential"], order: ord(10, 10), note: "24 episodes. Default start on Essential." },
      { id: "toaru-index-2", anilistId: 8937, title: "A Certain Magical Index II", views: E, tags: ["essential"], order: ord(20, 30), note: "24 episodes." },
      { id: "toaru-railgun", anilistId: 6213, title: "A Certain Scientific Railgun", views: E, tags: ["essential"], order: ord(30, 20), note: "24 episodes. On a strict timeline this season overlaps early Index. Essential keeps it in one block." },
      { id: "toaru-railgun-s", anilistId: 16049, title: "A Certain Scientific Railgun S", views: E, tags: ["essential"], order: ord(40, 50), note: "24 episodes, including Railgun's telling of the Sisters story." },
      { id: "toaru-endymion", anilistId: 11743, title: "A Certain Magical Index: The Miracle of Endymion", views: X, tags: ["essential"], order: ord(50, 40, 10), note: "The Index film, 90 minutes on AniList. Placed after Railgun S on Essential and in early 2013 on Complete." },
      { id: "toaru-index-3", anilistId: 100185, title: "A Certain Magical Index III", views: E, tags: ["essential"], order: ord(60, 60), note: "26 episodes." },
      { id: "toaru-accel", anilistId: 104463, title: "A Certain Scientific Accelerator", views: E, tags: ["essential"], order: ord(70, 70), note: "12 episodes." },
      { id: "toaru-railgun-t", anilistId: 104462, title: "A Certain Scientific Railgun T", views: E, tags: ["essential"], order: ord(80, 80), note: "25 episodes." },
      { id: "toaru-railgun-ova", anilistId: 9047, title: "Railgun OVA: Misaka is now the center of attention", views: M, tags: ["optional"], order: ord(null, null, 20), note: "A 34-minute OVA. Not part of the television path." },
      { id: "toaru-item", anilistId: 186742, title: "A Certain Dark Item", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "AniList's English title for Toaru Anbu no Item. It started airing 9 October 2026 and is not inserted into the Index and Railgun path." },
      { id: "toaru-railgun-4", anilistId: 186743, title: "A Certain Scientific Railgun Season 4", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 910), note: "Announced on AniList with no air date and no episode count. Not on Essential." }
    ]
  },
  {
    slug: "naruto",
    name: "Naruto",
    seoTitle: "Naruto Watch Order: Where to Start + Full Path",
    description:
      "Naruto watch order: the original series, Shippuden, then Boruto only on the complete run. Filler ranges are not tagged until a cited list is checked.",
    dek: "Naruto, then Shippuden. Boruto is the sequel, not a requirement to finish Naruto's story.",
    explainer: [
      "Essential is the two television series that adapt Naruto's own story: Naruto, then Naruto Shippuden. AniList lists them as 220 episodes and 500 episodes. This version does not cut filler. A filler cut would be a list of episode ranges, and those ranges are not tagged here until they are checked against a cited source. Skipping filler is a real time save in this franchise. Publishing an unchecked range would not be.",
      "Boruto: Naruto Next Generations is the sequel about the next generation. It clearly belongs to the same franchise and it is not required to finish Shippuden. It is on Complete, tagged optional. The Last is the epilogue film and sits with Complete and with the films. A second part of Boruto is listed as not yet released and stays unreviewed.",
      "The films are side stories except where the note says otherwise. The Boruto film's story is also where the Boruto television series begins, so Essential does not ask you to watch both."
    ],
    viewNotes: {
      essential: "Naruto, then Shippuden. The full episode counts are included because filler is not split out.",
      complete: "Both series, then The Last, then Boruto. Unreviewed announcements sit at the bottom.",
      extras: "Theatrical films and The Last. Filler arcs are not listed as their own rows in this version."
    },
    faqs: [
      {
        q: "Can I skip Naruto filler?",
        a: "Yes, many people do. This page does not yet mark filler ranges, so Essential still includes all 220 and all 500 episodes. When a range is added from a cited list, the row will say whether that list was verified."
      },
      {
        q: "Do I need Boruto?",
        a: "Not for Naruto's story. Boruto is the sequel series, 293 episodes on AniList, and it is on Complete only."
      },
      {
        q: "When do I watch The Last?",
        a: "After Shippuden if you are on the Complete list. It is the epilogue film. It is also on the film list. It is not required on Essential."
      },
      {
        q: "Is there a Two Blue Vortex anime?",
        a: "AniList lists Boruto: Naruto Next Generations Part 2 as not yet released, with no episode count. It is in the not-reviewed group. Naruto × Ninku is listed the same way."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "naruto-tv", anilistId: 20, title: "Naruto", views: E, tags: ["essential"], order: ord(10, 10), note: "220 episodes. Filler is not tagged, so this checkbox is the whole series." },
      { id: "naruto-shippuden", anilistId: 1735, title: "Naruto Shippuden", views: E, tags: ["essential"], order: ord(20, 20), note: "500 episodes. Same rule: no unverified filler cut." },
      { id: "naruto-last", anilistId: 16870, title: "The Last: Naruto the Movie", views: CM, tags: ["optional"], order: ord(null, 30, 90), note: "Epilogue film. Watch after Shippuden if you include it. Not required on Essential." },
      { id: "naruto-boruto", anilistId: 97938, title: "Boruto: Naruto Next Generations", views: C, tags: ["optional"], order: ord(null, 40), note: "Sequel series, 293 episodes. The television show retells the Boruto film's plot, so you do not need both for the story." },
      { id: "naruto-movie-1", anilistId: 936, title: "Naruto the Movie: Legend of the Stone of Gelel", views: M, tags: ["optional"], order: ord(null, null, 10), note: "Theatrical film. AniList dates this entry to 2005." },
      { id: "naruto-movie-2", anilistId: 2144, title: "Naruto the Movie: Guardians of the Crescent Moon Kingdom", views: M, tags: ["optional"], order: ord(null, null, 20), note: "Theatrical film. AniList dates this entry to 2006." },
      { id: "naruto-ship-movie-1", anilistId: 2472, title: "Naruto Shippuden: The Movie", views: M, tags: ["optional"], order: ord(null, null, 30), note: "First Shippuden film." },
      { id: "naruto-bonds", anilistId: 4437, title: "Naruto Shippuden the Movie: Bonds", views: M, tags: ["optional"], order: ord(null, null, 40), note: "Shippuden film." },
      { id: "naruto-will-of-fire", anilistId: 6325, title: "Naruto Shippuden the Movie: The Will of Fire", views: M, tags: ["optional"], order: ord(null, null, 50), note: "Shippuden film." },
      { id: "naruto-lost-tower", anilistId: 8246, title: "Naruto Shippuden the Movie: The Lost Tower", views: M, tags: ["optional"], order: ord(null, null, 60), note: "Shippuden film." },
      { id: "naruto-blood", anilistId: 10589, title: "Naruto Shippuden the Movie: Blood Prison", views: M, tags: ["optional"], order: ord(null, null, 70), note: "Shippuden film." },
      { id: "naruto-road", anilistId: 13667, title: "Road to Ninja: Naruto the Movie", views: M, tags: ["optional"], order: ord(null, null, 80), note: "Shippuden film." },
      { id: "naruto-boruto-movie", anilistId: 21220, title: "Boruto: Naruto the Movie", views: M, tags: ["optional"], order: ord(null, null, 100), note: "The Boruto television series retells this story. The film is optional if you watch the series." },
      { id: "naruto-boruto-2", anilistId: 165523, title: "Boruto: Naruto Next Generations Part 2", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "Not yet released on AniList. Not placed on Essential." },
      { id: "naruto-ninku", anilistId: 162561, title: "Naruto × Ninku", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 910), note: "A crossover listed as not yet released. Not part of the Naruto television path." }
    ]
  },
  {
    slug: "one-piece",
    name: "One Piece",
    seoTitle: "One Piece Watch Order: Where to Start + Full Path",
    description:
      "One Piece watch order: the television series counted from AniList's next scheduled episode, plus the major films. Filler arcs are not tagged.",
    dek: "One long television series. The films are optional. The episode total moves, and the row says where the number came from.",
    explainer: [
      "One Piece is one television series. Essential and Complete are that series. There is no second show you have to splice in. Filler arcs exist in the fandom's lists and they are not tagged on this page, because a range without a cited source would be a guess.",
      "AniList still marks the series as releasing and does not publish a finished episode count. On 1 December 2026 its schedule listed episode 1181 as the next episode, so this row counts 1180 episodes at the 24 minutes AniList lists per episode. The official ONE PIECE.com page for episode 1180 gives the broadcast date 27 September 2026. When AniList later publishes a higher next-episode number, the update job can move this count. It should not invent a watch order for a new film.",
      "The film list here is the later theatrical run people actually ask about: Strong World, Film Z, Film Gold, Stampede, and Film Red. Earlier films are not all copied onto the page. Two future films and a 2027 remake series are in the not-reviewed group."
    ],
    viewNotes: {
      essential: "The television series only. One checkbox, because the show is one continuous run and filler is not split.",
      complete: "The same series. Unreviewed future projects are listed underneath and are not a recommended order.",
      extras: "Five later theatrical films. They are not required to follow the television story."
    },
    faqs: [
      {
        q: "How many episodes are checked off by the television row?",
        a: "1,180, from AniList listing episode 1,181 as the next scheduled episode on 1 December 2026, at 24 minutes each. It is not a finished total."
      },
      {
        q: "Should I watch the films between arcs?",
        a: "Not on Essential. The films on this page are optional side stories. They do not replace television episodes."
      },
      {
        q: "Is there a remake?",
        a: "AniList lists THE ONE PIECE as not yet released, with a 2027 start date. It is not the Essential path and it does not replace the 1999 series."
      },
      {
        q: "Where is the filler guide?",
        a: "Not on this version. Skipping filler would save time, and the calculator will say so only after filler-tagged rows exist with runtimes. None are tagged yet."
      }
    ],
    sources: [
      anilistSource,
      {
        name: "ONE PIECE.com episode 1180",
        url: "https://one-piece.com/anime/82905/index.html",
        usedFor: "Official broadcast date for episode 1180, 27 September 2026. Used as a second check on the AniList next-episode number, not as a streaming guide."
      }
    ],
    entries: [
      { id: "op-tv", anilistId: 21, title: "One Piece", views: E, tags: ["essential"], order: ord(10, 10), note: "AniList does not publish a finished episode count. The official episode 1180 page lists a broadcast on 27 September 2026." },
      { id: "op-strong", anilistId: 4155, title: "One Piece Film: Strong World", views: M, tags: ["optional"], order: ord(null, null, 10), note: "Theatrical film. Not required for the television run." },
      { id: "op-z", anilistId: 12859, title: "One Piece Film: Z", views: M, tags: ["optional"], order: ord(null, null, 20), note: "Theatrical film." },
      { id: "op-gold", anilistId: 21335, title: "One Piece Film: Gold", views: M, tags: ["optional"], order: ord(null, null, 30), note: "Theatrical film." },
      { id: "op-stampede", anilistId: 105143, title: "One Piece: Stampede", views: M, tags: ["optional"], order: ord(null, null, 40), note: "Theatrical film." },
      { id: "op-red", anilistId: 141902, title: "One Piece Film: Red", views: M, tags: ["optional"], order: ord(null, null, 50), note: "Theatrical film." },
      { id: "op-remake", anilistId: 171630, title: "THE ONE PIECE", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "A new adaptation listed as not yet released. It is not a replacement for the television series on Essential." },
      { id: "op-god-valley", anilistId: 215855, title: "One Piece Film: God Valley", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 910), note: "Listed as not yet released. Not added to the film order." },
      { id: "op-baad", anilistId: 215856, title: "One Piece Film: BAAD", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 920), note: "Listed as not yet released. Not added to the film order." },
      { id: "op-heroines", anilistId: 197178, title: "One Piece Heroines", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 930), note: "A 2026 special on AniList. Not reviewed as a required chapter or as a recap." }
    ]
  },
  {
    slug: "dragon-ball",
    name: "Dragon Ball",
    seoTitle: "Dragon Ball Watch Order: Where to Start + Full Path",
    description:
      "Dragon Ball watch order: the original series, Z Kai instead of the long Z broadcast, Daima, then Super. Z and Kai are never added together.",
    dek: "Essential uses Kai. Complete uses the original Z broadcast. They are two cuts of the same manga story.",
    explainer: [
      "Dragon Ball, the 1986 series, is the start. Dragon Ball Z and Dragon Ball Z Kai tell the same manga story after that. Kai is a later recut with fewer anime-original stretches. Essential uses Kai and Kai's 2014 Final Chapters, and it does not also include the 291-episode Z broadcast. Complete does the opposite: original Z, not Kai. Adding both in one view would count the same story twice.",
      "Dragon Ball Daima is a Toriyama-conceived series set after the Majin Buu saga and before the ten-year jump that closes Dragon Ball Z, which puts it before Dragon Ball Super. That placement is how reference summaries describe the show. It is on both Essential and Complete, after the Z cut you chose and before Super.",
      "Battle of Gods and Resurrection F were also retold inside the Super television series, so Essential does not require the films and the television arc. Broly and Super Hero were not retold as television seasons, so they stay on Essential after Super. Dragon Ball GT is an older sequel that Super does not follow. It is on the extras list as an alternate continuation, not on Essential. Dragon Ball Super: Beerus is airing and is not reviewed onto the path."
    ],
    viewNotes: {
      essential: "Dragon Ball, Kai, Kai's Final Chapters, Daima, Super, then the Broly and Super Hero films.",
      complete: "Dragon Ball, the original Z broadcast, Daima, Super, then Broly and Super Hero. Kai is the other cut, on Essential.",
      extras: "Films, plus Dragon Ball GT as an optional alternate sequel. Beerus is not in this film order."
    },
    faqs: [
      {
        q: "Do I watch Z or Kai?",
        a: "One of them. Essential is Kai, including The Final Chapters. Complete is the original Z broadcast of 291 episodes. They are alternate cuts, not sequels of each other."
      },
      {
        q: "Where is Daima?",
        a: "After the Z story and before Super. Wikipedia's series summary places it after the Majin Buu saga and before Z's ten-year timeskip."
      },
      {
        q: "Do the Super films replace the series?",
        a: "Battle of Gods and Resurrection F overlap the start of the Super television series, so they are extras. Broly and Super Hero come after the television series on Essential."
      },
      {
        q: "Is GT required?",
        a: "No. It is an older continuation and it is tagged optional on the extras list. Super does not follow it."
      }
    ],
    sources: [
      anilistSource,
      {
        name: "Dragon Ball Daima",
        url: "https://en.wikipedia.org/wiki/Dragon_Ball_Daima",
        usedFor: "Placement of Daima after the Majin Buu saga and before the ten-year timeskip. Episode count and dates for the row still come from AniList."
      }
    ],
    entries: [
      { id: "db-original", anilistId: 223, title: "Dragon Ball", views: E, tags: ["essential"], order: ord(10, 10), note: "153 episodes. Start here." },
      { id: "db-kai", anilistId: 6033, title: "Dragon Ball Z Kai", views: ["essential"], tags: ["essential"], order: ord(20, null), note: "The recut of Z through the Cell saga on this AniList entry, 97 episodes. Not the same row as the original broadcast." },
      { id: "db-kai-final", anilistId: 20635, title: "Dragon Ball Z Kai: The Final Chapters", views: ["essential"], tags: ["essential"], order: ord(30, null), note: "AniList lists the 2014 continuation as 69 episodes. Watch it after the first Kai series." },
      { id: "db-z", anilistId: 813, title: "Dragon Ball Z", views: ["complete"], tags: ["optional"], order: ord(null, 20), note: "291 episodes. This is the long broadcast. Do not add it on top of Kai. Essential uses Kai instead." },
      { id: "db-daima", anilistId: 170083, title: "Dragon Ball Daima", views: E, tags: ["essential"], order: ord(40, 30), note: "20 episodes. Placed after the Z story and before Super." },
      { id: "db-super", anilistId: 21175, title: "Dragon Ball Super", views: E, tags: ["essential"], order: ord(50, 40), note: "131 episodes. The television series retells Battle of Gods and Resurrection F, so those films are not also required." },
      { id: "db-broly", anilistId: 101302, title: "Dragon Ball Super: Broly", views: X, tags: ["essential"], order: ord(60, 50, 40), note: "Film. Not retold as a television season, so it stays on Essential after Super." },
      { id: "db-hero", anilistId: 133898, title: "Dragon Ball Super: Super Hero", views: X, tags: ["essential"], order: ord(70, 60, 50), note: "Film after Broly on this path." },
      { id: "db-bog", anilistId: 14837, title: "Dragon Ball Z: Battle of Gods", views: M, tags: ["optional"], order: ord(null, null, 10), note: "Overlaps the start of Dragon Ball Super. Optional if you watch the television series." },
      { id: "db-resf", anilistId: 20778, title: "Dragon Ball Z: Resurrection F", views: M, tags: ["optional"], order: ord(null, null, 20), note: "Also retold inside Dragon Ball Super." },
      { id: "db-gt", anilistId: 225, title: "Dragon Ball GT", views: M, tags: ["optional"], order: ord(null, null, 60), note: "64 episodes. An older sequel, not the path Super follows." },
      { id: "db-gt-special", anilistId: 987, title: "Dragon Ball GT: A Hero's Legacy", views: M, tags: ["optional"], order: ord(null, null, 70), note: "Special tied to GT, not to Super." },
      { id: "db-beerus", anilistId: 206814, title: "Dragon Ball Super: Beerus", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 900), note: "Airing as its own series on AniList. Not inserted into Essential until the order is reviewed." },
      { id: "db-patrol", anilistId: 206812, title: "Dragon Ball Super: Galactic Patrol", views: C, tags: ["unreviewed"], unreviewed: true, order: ord(null, 910), note: "Listed as not yet released. Not on Essential." }
    ]
  },
  {
    slug: "bleach",
    name: "Bleach",
    seoTitle: "Bleach Watch Order: Where to Start + Full Path",
    description:
      "Bleach watch order: the original television series, then Thousand-Year Blood War in its four parts. Filler ranges are not guessed.",
    dek: "The long series, then the four-part final arc. Films stay optional.",
    explainer: [
      "Essential and Complete currently match for the television story, because the original Bleach anime's filler is not split into cited ranges on this page. AniList lists that series as 366 episodes. Cutting it without a source would mean inventing which episodes leave the manga.",
      "Thousand-Year Blood War is the adaptation of the manga's final arc and it comes after the original series. AniList splits it into four seasons: 13 episodes, 13, 14, and 10. Watch them in that air order. The last part finished in 2026 on the AniList dates.",
      "The four theatrical films are on the extras list. They are not required to follow the television story into Thousand-Year Blood War."
    ],
    viewNotes: {
      essential: "Bleach, then the four Thousand-Year Blood War parts in air order.",
      complete: "The same path. There is no second television continuity to swap in.",
      extras: "Four films. Filler arcs from the 366-episode run are not broken out."
    },
    faqs: [
      {
        q: "Can I skip Bleach filler?",
        a: "People do. This page does not mark those ranges yet, so the original series is one 366-episode row."
      },
      {
        q: "Is Thousand-Year Blood War a remake of the whole show?",
        a: "No. It continues from the original series and adapts the final manga arc. Watch it after Bleach, in part order."
      },
      {
        q: "How many parts are there?",
        a: "Four on AniList: The Blood Warfare, The Separation, The Conflict, and The Calamity. The counts are 13, 13, 14, and 10 episodes."
      },
      {
        q: "Do the movies fit between seasons?",
        a: "They are optional on the extras list. Essential does not stop the television series for them."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "bleach-tv", anilistId: 269, title: "Bleach", views: E, tags: ["essential"], order: ord(10, 10), note: "366 episodes. Filler is not tagged in this version." },
      { id: "bleach-tybw-1", anilistId: 116674, title: "Bleach: Thousand-Year Blood War", views: E, tags: ["essential"], order: ord(20, 20), note: "First part, 13 episodes." },
      { id: "bleach-tybw-2", anilistId: 159322, title: "Thousand-Year Blood War: The Separation", views: E, tags: ["essential"], order: ord(30, 30), note: "Second part, 13 episodes." },
      { id: "bleach-tybw-3", anilistId: 169755, title: "Thousand-Year Blood War: The Conflict", views: E, tags: ["essential"], order: ord(40, 40), note: "Third part, 14 episodes." },
      { id: "bleach-tybw-4", anilistId: 185874, title: "Thousand-Year Blood War: The Calamity", views: E, tags: ["essential"], order: ord(50, 50), note: "Fourth part, 10 episodes. AniList dates it July to October 2026." },
      { id: "bleach-nobody", anilistId: 1686, title: "Bleach: Memories of Nobody", views: M, tags: ["optional"], order: ord(null, null, 10), note: "Theatrical film." },
      { id: "bleach-diamond", anilistId: 2889, title: "Bleach: The DiamondDust Rebellion", views: M, tags: ["optional"], order: ord(null, null, 20), note: "Theatrical film." },
      { id: "bleach-fade", anilistId: 4835, title: "Bleach: Fade to Black", views: M, tags: ["optional"], order: ord(null, null, 30), note: "Theatrical film." },
      { id: "bleach-hell", anilistId: 8247, title: "Bleach: Hell Verse", views: M, tags: ["optional"], order: ord(null, null, 40), note: "Theatrical film." }
    ]
  },
  {
    slug: "jojo",
    name: "JoJo's Bizarre Adventure",
    seoTitle: "JoJo Watch Order: Where to Start + Full Path",
    description:
      "JoJo watch order from Phantom Blood through Steel Ball Run, using the television and Netflix-era parts in release order. Older OVAs stay optional.",
    dek: "Part order and release order match. Steel Ball Run is the next anime, and it is still airing.",
    explainer: [
      "The 2012 television season is the start. AniList lists it as one 26-episode series covering Part 1, Phantom Blood, and Part 2, Battle Tendency, in that story order. This page does not split those 26 episodes into smaller checkboxes. After that, the seasons follow the parts: Stardust Crusaders in two cours, Diamond is Unbreakable, Golden Wind, then Stone Ocean.",
      "Stone Ocean is split on AniList into a 12-episode part and a 26-episode part. This page follows that listing and does not add a third part the API did not return. Steel Ball Run is Part 7 and a new continuity. It is still the next anime, so Essential places it after Stone Ocean. The first stage is one finished 47-minute episode. The second stage is airing: AniList lists 11 episodes and, on 1 December 2026, episode 11 as the next one.",
      "The 1990s OVAs and the 2007 Phantom Blood film are earlier, different adaptations. They are on the extras list, not a substitute for the 2012 season."
    ],
    viewNotes: {
      essential: "2012 season, Stardust Crusaders, Diamond is Unbreakable, Golden Wind, Stone Ocean, then Steel Ball Run.",
      complete: "The same path. Release order and part order do not diverge for these seasons.",
      extras: "Older OVAs and the 2007 Phantom Blood film. They are alternate adaptations."
    },
    faqs: [
      {
        q: "Where do I start JoJo?",
        a: "The 2012 television series. It begins with Phantom Blood."
      },
      {
        q: "Is Steel Ball Run a sequel I can skip?",
        a: "It is a new continuity, and it is the next adaptation. Essential keeps it after Stone Ocean and labels the airing cour with the episodes already behind AniList's next slot."
      },
      {
        q: "Why is Stone Ocean two rows?",
        a: "That is how AniList lists it: 12 episodes, then 26. The page does not merge them or invent a third row."
      },
      {
        q: "What about the old OVAs?",
        a: "They adapt earlier material in a different production. They are optional extras, not the start."
      }
    ],
    sources: [anilistSource],
    entries: [
      { id: "jojo-2012", anilistId: 14719, title: "JoJo's Bizarre Adventure (2012)", views: E, tags: ["essential"], order: ord(10, 10), note: "26 episodes. Covers Phantom Blood and Battle Tendency in that order." },
      { id: "jojo-sc", anilistId: 20474, title: "Stardust Crusaders", views: E, tags: ["essential"], order: ord(20, 20), note: "24 episodes. First cour of Part 3." },
      { id: "jojo-sc-2", anilistId: 20799, title: "Stardust Crusaders: Battle in Egypt", views: E, tags: ["essential"], order: ord(30, 30), note: "24 episodes. Second cour of Part 3." },
      { id: "jojo-diu", anilistId: 21450, title: "Diamond is Unbreakable", views: E, tags: ["essential"], order: ord(40, 40), note: "39 episodes. Part 4." },
      { id: "jojo-gw", anilistId: 102883, title: "Golden Wind", views: E, tags: ["essential"], order: ord(50, 50), note: "39 episodes. Part 5." },
      { id: "jojo-so", anilistId: 131942, title: "Stone Ocean", views: E, tags: ["essential"], order: ord(60, 60), note: "12 episodes on this AniList entry. Part 6." },
      { id: "jojo-so-2", anilistId: 146722, title: "Stone Ocean Part 2", views: E, tags: ["essential"], order: ord(70, 70), note: "26 episodes. AniList's second Stone Ocean entry." },
      { id: "jojo-sbr-1", anilistId: 190327, title: "Steel Ball Run: 1st Stage", views: E, tags: ["essential"], order: ord(80, 80), note: "One 47-minute episode, finished. Part 7's opening stage." },
      { id: "jojo-sbr-2", anilistId: 210482, title: "Steel Ball Run: 2nd and 3rd Stage", views: E, tags: ["essential"], order: ord(90, 90), note: "The airing continuation. The row counts episodes already behind the next AniList slot, not a forecast." },
      { id: "jojo-ova-1993", anilistId: 666, title: "JoJo's Bizarre Adventure OVA (1993)", views: M, tags: ["optional"], order: ord(null, null, 10), note: "Older OVA adaptation. Not the start." },
      { id: "jojo-ova-2000", anilistId: 665, title: "JoJo's Bizarre Adventure OVA (2000)", views: M, tags: ["optional"], order: ord(null, null, 20), note: "Later OVA set. Not a substitute for Stardust Crusaders." },
      { id: "jojo-pb-movie", anilistId: 3603, title: "JoJo's Bizarre Adventure: Phantom Blood (2007 film)", views: M, tags: ["optional"], order: ord(null, null, 30), note: "A film adaptation of Part 1. Essential uses the 2012 series." }
    ]
  }
];

const built = franchises.map((franchise) => ({
  ...franchise,
  updated: UPDATED,
  entries: franchise.entries.map(makeEntry)
}));

const ids = new Set();
for (const franchise of built) {
  if (!franchise.entries.some((entry) => entry.views.includes("essential") && !entry.unreviewed)) {
    throw new Error(`${franchise.slug} has no essential path`);
  }
  for (const entry of franchise.entries) {
    if (ids.has(entry.id)) throw new Error(`Duplicate id ${entry.id}`);
    ids.add(entry.id);
    if (entry.unreviewed && entry.views.includes("essential")) {
      throw new Error(`${entry.id} is unreviewed on Essential`);
    }
    for (const view of entry.views) {
      if (!entry.unreviewed && entry.order[view] == null) throw new Error(`${entry.id} missing ${view} order`);
    }
  }
}

mkdirSync("src/data", { recursive: true });
mkdirSync("data", { recursive: true });
const payload = {
  generatedAt: UPDATED,
  source: "AniList GraphQL, fetched 1 December 2026. Essential order is editorial and is not rewritten by the catalog sync.",
  franchises: built
};
writeFileSync("src/data/franchises.json", JSON.stringify(payload, null, 2));
writeFileSync("data/anilist-snapshot.json", JSON.stringify([...media.values()], null, 2));
console.log(`Wrote ${built.length} franchises, ${ids.size} entries`);
