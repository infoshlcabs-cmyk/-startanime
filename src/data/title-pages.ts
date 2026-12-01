export interface TitlePage {
  id: string;
  h1: string;
  description: string;
  answer: string;
  body: string[];
  faqs?: { q: string; a: string }[];
}

export const titlePages: Record<string, TitlePage> = {
  "fate-ubw-1": {
    id: "fate-ubw-1",
    h1: "Fate watch order: start with Unlimited Blade Works",
    description: "Start Fate with the 2014 Unlimited Blade Works TV series, both cours, then the Heaven's Feel films. Zero can wait.",
    answer: "Start with the 2014 Unlimited Blade Works television series, season 1 then season 2. After that, watch the three Heaven's Feel films. Leave Fate/Zero until those are done, unless you already know you want the prequel first.",
    body: [
      "AniList splits the TV route into 13 episodes (2014) and 13 more (2015). Watch them as one series. The 2010 Unlimited Blade Works film is an earlier, shorter pass at the same route. It is optional once you are watching the TV version.",
      "The 2006 series mixes the visual novel's routes. It is on the Complete list for people who want every adaptation, and it is a poor place to begin.",
      "There is a 10-minute sunny day special after season 2. Skip it on a first watch. It is an alternate ending, not a bridge into the films."
    ],
    faqs: [
      {
        q: "Is the Unlimited Blade Works film required?",
        a: "No. The 2014–2015 television series is the version to watch. The 2010 film is an earlier adaptation of the same route."
      }
    ]
  },
  "fate-zero-1": {
    id: "fate-zero-1",
    h1: "Fate/Zero watch order: the prequel, after the routes",
    description: "Fate/Zero is the previous Holy Grail War. On this site it comes after Unlimited Blade Works and Heaven's Feel, not before.",
    answer: "Watch Fate/Zero after Unlimited Blade Works and the Heaven's Feel films if you want the stay-night twists intact. Watch it first if you would rather see the wars in story order. Both are defensible. This site's default is the first one.",
    body: [
      "Zero aired in 2011 and 2012, two cours of 13 and 12 episodes. Season 2 picks up immediately. Do not put another Fate show between them.",
      "Zero tells the war before Fate/stay night, and it states things the later routes still treat as reveals. That is the whole argument. Release order puts Zero before the 2014 series because that is when it was broadcast. The Essential list does not.",
      "Apocrypha, Grand Order, and strange Fake are different stories. None of them prepare you for Zero."
    ],
    faqs: [
      {
        q: "Can I start Fate with Fate/Zero?",
        a: "Yes. It is a complete war and it was animated before the Unlimited Blade Works series. You will meet stay-night characters with information the routes are still hiding."
      }
    ]
  },
  "fate-hf-1": {
    id: "fate-hf-1",
    h1: "Heaven's Feel watch order: three films, in order",
    description: "Watch both Unlimited Blade Works cours, then Heaven's Feel I, II, and III. Fate/Zero is not required first.",
    answer: "Watch Unlimited Blade Works season 1 and season 2, then Heaven's Feel in order: presage flower, lost butterfly, spring song. Do not open with the third film.",
    body: [
      "The three films are one route, released in 2017, 2019, and 2020. AniList's runtimes are 120, 117, and 122 minutes. They assume you have already seen the television war.",
      "Fate/Zero is the previous war. On the Essential list it comes after spring song, not before presage flower. If you have already seen Zero, there is nothing to rewatch before the films.",
      "The 2010 Unlimited Blade Works movie does not stand in for the TV series here."
    ]
  },
  "fate-2006": {
    id: "fate-2006",
    h1: "The 2006 Fate/stay night series mixes the routes",
    description: "The 2006 Fate/stay night anime is 24 episodes and combines routes. It is not the recommended start.",
    answer: "Do not start with the 2006 series. It is 24 episodes and it combines material from more than one Fate/stay night route. Use Unlimited Blade Works instead.",
    body: [
      "It stays on the Complete list because it is a real adaptation, aired from January 2006. People who grew up on it are not wrong about what they saw. It is just a muddled map for a first visit.",
      "After it, release order goes to the 2010 film and then Fate/Zero. Essential never sends you here."
    ]
  },
  "fate-fake": {
    id: "fate-fake",
    h1: "Fate/strange Fake watch order",
    description: "Watch the Whispers of Dawn special, then the 13-episode Fate/strange Fake series. It is not a sequel to Heaven's Feel.",
    answer: "Watch the Whispers of Dawn special first, then the 13-episode Fate/strange Fake series from early 2026. You do not need Heaven's Feel or Zero first. It is a separate story.",
    body: [
      "Whispers of Dawn is 55 minutes, dated July 2023 on AniList. The television series is 13 episodes of about 25 minutes, January to March 2026.",
      "A continuation is listed on AniList with no episodes and no air date. It is not in the order. When it exists as a finished season, it can be placed. Until then, stop after the 13."
    ],
    faqs: [
      {
        q: "Is strange Fake part of stay night?",
        a: "No. It is another Fate story. Unlimited Blade Works and Heaven's Feel are not homework for it."
      }
    ]
  },
  "mono-bake": {
    id: "mono-bake",
    h1: "Monogatari watch order starts with Bakemonogatari",
    description: "Start Monogatari at Bakemonogatari, 15 episodes. The Kizumonogatari films come next on this site, or much later if you follow broadcast order.",
    answer: "Start with Bakemonogatari. Fifteen episodes, 2009. Every sensible Monogatari order begins there, whether you put Kizumonogatari next or save the films for 2016.",
    body: [
      "On this site the three Kizumonogatari films are next, because that is where the novels place the story they tell. Broadcast order waits until after Koyomimonogatari. Both are written up on the chronological page. Neither one starts with the films.",
      "Nisemonogatari follows the films on the Essential list, and follows Bake directly if you are using release order."
    ]
  },
  "mono-kizu-1": {
    id: "mono-kizu-1",
    h1: "Kizumonogatari watch order: three films, two slots",
    description: "Watch the three Kizumonogatari films after Bakemonogatari, or after Koyomimonogatari if you follow the broadcast. Skip the later recut on a first pass.",
    answer: "Watch Kizumonogatari as three films, in order: Tekketsu, Nekketsu, Reiketsu. Put them right after Bakemonogatari, or after Koyomimonogatari if you are following the year they actually opened.",
    body: [
      "The films opened in January 2016, August 2016, and January 2017. AniList's runtimes are 64, 68, and 82 minutes. They explain Koyomi and Kiss-shot's first meeting, which the early TV series is not in a hurry to explain.",
      "Koyomi Vamp (2024, 144 minutes) recuts the trilogy into one film. It is a recap. It does not replace the three films, and it does not belong in the middle of Bakemonogatari."
    ],
    faqs: [
      {
        q: "Should Kizumonogatari be first?",
        a: "No. Bakemonogatari comes first either way. The only real choice is whether the films are second or whether they wait until 2016."
      }
    ]
  },
  "mono-hana": {
    id: "mono-hana",
    h1: "Hanamonogatari goes after Second Season",
    description: "Hanamonogatari aired during Monogatari Series Second Season and is set later. Watch the 26-episode season first, then these five episodes.",
    answer: "Watch Monogatari Series Second Season, then Hanamonogatari. Five episodes. It aired in August 2014, in the middle of that season's broadcast, and the story sits after it.",
    body: [
      "Both the Essential list and the release list on this site use that placement. The broadcast slot is the confusing part, not the story slot.",
      "Tsukimonogatari is next."
    ]
  },
  "mono-off": {
    id: "mono-off",
    h1: "Off & Monster Season comes after Zoku",
    description: "Watch Monogatari through Zoku Owarimonogatari before the 14-episode Off & Monster Season. Karen Ogre is not part of that season.",
    answer: "Finish Zoku Owarimonogatari, then watch Off & Monster Season. Fourteen episodes, July to October 2024. The season is about the girls' stories after Koyomi's is over.",
    body: [
      "A 13-minute story, A Cruel Fairy Tale, was released on 17 August 2024, during the season, and AniList lists it separately. Watch it with the season. It is not a sequel to episode 14, and it is not a prequel you need years earlier.",
      "Karen Ogre is dated 31 December 2026 on AniList and has no runtime. It is listed on the franchise page as not reviewed. It is not episode 15 until someone places it."
    ]
  },
  "toaru-index": {
    id: "toaru-index",
    h1: "A Certain Magical Index is the default start",
    description: "Start Toaru with A Certain Magical Index, 24 episodes, then Index II. Railgun can come before Index if you want the spin-off first.",
    answer: "Start with A Certain Magical Index, 24 episodes from 2008, then Index II. That is the spine of this site's list. Railgun is the other door: a lot of people like it more, and it overlaps the same months.",
    body: [
      "A strict calendar would open with Railgun and would later cut Railgun S around the Sisters story, because Index also tells that case. This site does not publish that episode split. The blocks are whole seasons.",
      "If you do start with Railgun, still come back to Index before Index III. Accelerator and Railgun T assume the earlier shows."
    ],
    faqs: [
      {
        q: "Is it wrong to start with Railgun?",
        a: "No. Railgun's first season stands up on its own. You will meet the same city Index is about, from the side. Come back to Index before the later seasons pile up."
      }
    ]
  },
  "toaru-railgun": {
    id: "toaru-railgun",
    h1: "Where Railgun sits next to Index",
    description: "Railgun's first 24 episodes overlap early Index. On this site they come after Index II, as one block, not woven in episode by episode.",
    answer: "Watch Railgun as its own 24-episode season. On the Essential list it comes after Index and Index II. On the release list it comes between them, because that is 2009.",
    body: [
      "The overlap is real. Railgun is happening beside the start of Index, not after Index III. Putting the whole season in one block is a choice, made so the page does not pretend to a scene-by-scene cut.",
      "Railgun S is the next Railgun season, and it retells the Sisters story. Endymion, the Index film, sits near it in 2013."
    ]
  },
  "toaru-railgun-s": {
    id: "toaru-railgun-s",
    h1: "Railgun S is the other telling of the Sisters story",
    description: "Railgun S retells the Sisters arc from Misaka's side. Watch it after the first Railgun season. Index has its own version of the same case.",
    answer: "Watch the first Railgun season, then Railgun S. Twenty-four episodes, from 2013. It tells the Sisters story from Misaka's side. Index also covers that case. You do not need a special episode number to switch between them.",
    body: [
      "Essential plays Index and Index II before Railgun S, so you hear Index's version first. Release order puts the Endymion film in February 2013 and Railgun S in April.",
      "The Railgun OVA about Misaka being the center of attention is 34 minutes and optional. It is not the bridge into Railgun T."
    ]
  },
  "naruto-tv": {
    id: "naruto-tv",
    h1: "Naruto watch order: 220 episodes, then Shippuden",
    description: "Watch the 2002 Naruto series, 220 episodes, before Shippuden. A community list marks 90 of those episodes as filler.",
    answer: "Watch Naruto, then Naruto Shippuden. The first series is 220 episodes, from October 2002. The films are not required between them.",
    body: [
      "Anime Filler List, updated 14 April 2024, marks 90 of the 220 as filler: episodes 26, 97, 101–106, 136–140, and 143–219. Mixed episodes are not in that count. The checkbox on the franchise page is still the whole series, so those 90 episodes are inside it, not added on top. At 23 minutes each, that community label is about 34 and a half hours.",
      "Shippuden starts after the time skip. Boruto is another show, later."
    ]
  },
  "naruto-shippuden": {
    id: "naruto-shippuden",
    h1: "Naruto Shippuden watch order",
    description: "Watch the original Naruto series before Shippuden's 500 episodes. A community list marks 203 Shippuden episodes as filler.",
    answer: "Finish the original Naruto series, then start Shippuden at episode 1. Five hundred episodes, from February 2007. You do not need the movies first.",
    body: [
      "Anime Filler List, updated 3 September 2024, marks 203 episodes as filler and a further set as mixed. The mixed ones still carry manga material, so they are not in the skip figure. The 203, at the 23-minute length AniList gives this series, come to about 78 hours. The ranges are on the filler page. Episodes 1–19 are mixed, not filler. Do not skip the Kazekage Rescue opening.",
      "The Last is the epilogue film, after the war. Boruto is the sequel series. Essential stops when Shippuden stops."
    ],
    faqs: [
      {
        q: "What do I watch immediately before Shippuden?",
        a: "The original Naruto series. The theatrical films can wait."
      }
    ]
  },
  "naruto-boruto": {
    id: "naruto-boruto",
    h1: "Boruto watch order, after the war",
    description: "Boruto is optional. Watch Naruto and Shippuden first. The Last is the epilogue film. The Boruto movie retells the start of the series.",
    answer: "Boruto is not required to finish Naruto. If you want it, watch Naruto, then Shippuden, then the series. The Last, the epilogue film, fits before Boruto and after the war.",
    body: [
      "AniList lists 293 episodes, April 2017 to March 2023. The Boruto film covers ground the television series also covers. Pick one.",
      "Part 2 is on AniList with no date and no episode count. It is named on the franchise page and left unordered. Naruto × Ninku is in the same bucket."
    ]
  },
  "op-tv": {
    id: "op-tv",
    h1: "One Piece watch order",
    description: "Watch One Piece from episode 1. AniList's schedule on 1 December 2026 put the next episode at 1181, so this row counts 1180.",
    answer: "Watch the television series from episode 1. There is no second show to splice in. The films are optional and sit beside the series, not between arcs on this list.",
    body: [
      "AniList still has no finished episode total. On 1 December 2026 its next scheduled episode was 1181, so the row counts 1180 episodes at 24 minutes. The official episode 1180 page gives 27 September 2026 as the broadcast date.",
      "Anime Filler List, updated 28 June 2026, marks 94 episodes as pure filler, through episode 1168. That is about 37 and a half hours at 24 minutes. Episodes 1169–1180 are outside that update, so they are not called filler here. Mixed episodes stay in the run.",
      "Strong World, Film Z, Gold, Stampede, and Film Red are the films on the extras list. A 2027 remake and two unreleased films are named on the franchise page and not ordered."
    ]
  },
  "db-original": {
    id: "db-original",
    h1: "Dragon Ball starts with the 1986 series",
    description: "Start with Dragon Ball, 153 episodes. Then pick Kai or the original Z, not both, before Daima and Super.",
    answer: "Start with Dragon Ball, 153 episodes, from 1986. Then choose one Z: Kai on the Essential list, or the 291-episode broadcast on the Complete list. Do not watch both back to back.",
    body: [
      "Daima comes after that choice and before Super. GT is an older sequel and stays off both of those paths.",
      "The early Dragon Ball films are extras. They are not how you get to Z."
    ]
  },
  "db-kai": {
    id: "db-kai",
    h1: "Dragon Ball Z Kai instead of the long Z",
    description: "Essential uses Dragon Ball Z Kai, 97 episodes, then The Final Chapters, 69 episodes. That replaces the 291-episode broadcast.",
    answer: "If you take the Essential path, watch Dragon Ball Z Kai (97 episodes, from 2009) and then The Final Chapters (69 episodes, from 2014). Skip the 291-episode Dragon Ball Z broadcast. It is the same manga story at the long length.",
    body: [
      "Kai is a recut, not a sequel. Adding it on top of Z counts the Cell and Buu sagas twice. The Complete list does the opposite and keeps Z.",
      "After the Final Chapters, Daima is next, then Super. The episode counts are AniList's. Some home-video editions number Kai differently. The rows follow the AniList entries, not a disc menu."
    ],
    faqs: [
      {
        q: "Do I watch Z and Kai?",
        a: "No. Pick one. Kai is the shorter cut. Z is the original broadcast, filler included."
      }
    ]
  },
  "db-z": {
    id: "db-z",
    h1: "Dragon Ball Z is the long broadcast, not a second sequel",
    description: "Dragon Ball Z is 291 episodes. Use it instead of Kai, not in addition. Daima and Super still come after.",
    answer: "Watch Dragon Ball Z if you want the 1989 broadcast: 291 episodes. Do not watch Kai afterwards. Kai retells this material.",
    body: [
      "The Complete list uses Z. The Essential list uses Kai. Daima and Super follow either one.",
      "Battle of Gods and Resurrection F overlap the start of Super, so they are not inserted at the end of Z as required chapters."
    ]
  },
  "db-daima": {
    id: "db-daima",
    h1: "Dragon Ball Daima goes after Buu and before Super",
    description: "Watch Daima's 20 episodes after Kai or Z, and before Dragon Ball Super. It is set after the Buu saga.",
    answer: "Watch Dragon Ball Daima after you finish Z or Kai, and before Super. Twenty episodes, October 2024 to February 2025. It is a side story after Majin Buu and before the ten-year jump, which puts it before Super even though Super aired nine years earlier.",
    body: [
      "That placement is the one described in the series' own setup and in the Wikipedia summary of the show. It is not a studio-issued watch-order chart.",
      "GT does not follow Daima. Beerus, the 2026 series, was already airing in December and has no reviewed slot."
    ]
  },
  "db-super": {
    id: "db-super",
    h1: "Dragon Ball Super watch order",
    description: "Watch Dragon Ball Super after Daima. The TV series retells Battle of Gods and Resurrection F. Broly and Super Hero come after the 131 episodes.",
    answer: "Watch the 131-episode Dragon Ball Super television series after Daima. Then the Broly film, then Super Hero. You do not also need Battle of Gods and Resurrection F. The series retells them.",
    body: [
      "Those two older films stay on the extras list for anyone who wants the theatrical versions. Broly (2018, 100 minutes) and Super Hero (2022, 99 minutes) were not retold as television seasons, so they stay in the path.",
      "Dragon Ball Super: Beerus started in October 2026 and AniList's next episode, as of 1 December, was episode 9 on 6 December. It is not placed. Galactic Patrol has no date."
    ]
  },
  "bleach-tv": {
    id: "bleach-tv",
    h1: "Bleach watch order before the final arc",
    description: "Watch the 2004 Bleach series, 366 episodes, before Thousand-Year Blood War. A community list marks 163 of those episodes as filler.",
    answer: "Watch the 2004 Bleach series, then Thousand-Year Blood War in its four parts. The films are not required. The original series is 366 episodes, and a community list marks 163 of them as filler.",
    body: [
      "Anime Filler List, updated 26 October 2026, counts those 163 across the whole 366. At 24 minutes each, that is about 65 hours. The long blocks are 64–108, 168–189, 228–266, and 311–341. Mixed episodes are left in. Thousand-Year Blood War is a different show and is not part of that filler list.",
      "Memories of Nobody, DiamondDust Rebellion, Fade to Black, and Hell Verse can sit on a shelf. They do not bridge into the final arc."
    ]
  },
  "bleach-tybw-1": {
    id: "bleach-tybw-1",
    h1: "Thousand-Year Blood War watch order",
    description: "After the original Bleach series, watch Thousand-Year Blood War in four parts: 13, 13, 14, and 10 episodes.",
    answer: "After the 366-episode series, watch Thousand-Year Blood War straight through: the 2022 season (13), The Separation (13), The Conflict (14), and The Calamity (10). The Calamity aired from July to October 2026.",
    body: [
      "It is the manga's last arc, not a remake of the 2004 show. Starting at The Calamity will not make sense.",
      "The four films stay optional. Nothing in this arc depends on Hell Verse."
    ],
    faqs: [
      {
        q: "How many episodes is the final arc?",
        a: "Fifty, in four seasons: 13, 13, 14, and 10, using AniList's split."
      }
    ]
  },
  "jojo-2012": {
    id: "jojo-2012",
    h1: "JoJo watch order starts in 2012",
    description: "Start JoJo with the 2012 series, 26 episodes, covering Phantom Blood and Battle Tendency. Then Stardust Crusaders.",
    answer: "Start with the 2012 television series. Twenty-six episodes. It adapts Phantom Blood and then Battle Tendency. Stardust Crusaders is next, in two cours.",
    body: [
      "The 1993 OVA, the 2000 OVA, and the 2007 Phantom Blood film are older adaptations. They are not the start, and they are not required before Part 3.",
      "Part order and release order agree from here through Stone Ocean. Part 5 is Golden Wind. Part 7, Steel Ball Run, is a new continuity and still comes after Stone Ocean on this list."
    ]
  },
  "jojo-gw": {
    id: "jojo-gw",
    h1: "JoJo Part 5 watch order: Golden Wind",
    description: "Golden Wind is JoJo Part 5, 39 episodes. Watch the 2012 season, Stardust Crusaders, and Diamond is Unbreakable first.",
    answer: "Watch Parts 1 through 4 first, then Golden Wind. That means the 2012 season, both Stardust Crusaders cours, and Diamond is Unbreakable. Golden Wind is 39 episodes, from 2018.",
    body: [
      "Stone Ocean is Part 6 and comes after. Steel Ball Run is Part 7. Neither is a shortcut to Italy.",
      "The old OVAs do not count as Parts 1–3 for this path."
    ],
    faqs: [
      {
        q: "What is JoJo Part 5 called?",
        a: "Golden Wind. AniList's title is JoJo's Bizarre Adventure: Golden Wind, 39 episodes."
      }
    ]
  },
  "jojo-sbr-1": {
    id: "jojo-sbr-1",
    h1: "Steel Ball Run watch order",
    description: "Steel Ball Run is JoJo Part 7, a new continuity. Watch it after Stone Ocean. The first stage is one 47-minute episode.",
    answer: "Watch Steel Ball Run after Stone Ocean. It is Part 7 and a different continuity, and it is still the next anime. The first stage is one finished episode, 47 minutes, from 19 March 2026. Then the 2nd and 3rd stage.",
    body: [
      "On 1 December 2026, AniList listed that second entry as 11 episodes and pointed at episode 11 on 4 December as the next one. This row counts the 10 already behind that slot, at 23 minutes. It does not count a future episode as watched.",
      "You can follow the race without Parts 1–6. You will miss what the part is answering. The Essential list does not treat a cold start as the order.",
      "AniList's Stone Ocean split is 12 episodes, then 26. There is no third Stone Ocean row on this site."
    ],
    faqs: [
      {
        q: "Is Steel Ball Run a sequel to Stone Ocean?",
        a: "It is the next part, and it is a new continuity. Watch it after Stone Ocean. Do not look for Jolyne in the race."
      }
    ]
  }
};
