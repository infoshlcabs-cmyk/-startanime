export interface GuideFaq {
  q: string;
  a: string;
}

export interface BeforeGuide {
  slug: string;
  entryId: string;
  title: string;
  description: string;
  paragraphs: string[];
  pathIds: string[];
  afterword: string;
  faqs: GuideFaq[];
}

export interface OrderGuide {
  franchise: string;
  title: string;
  description: string;
  paragraphs: string[];
  leftLabel: string;
  leftView: "essential" | "complete";
  rightLabel: string;
  rightView: "essential" | "complete";
  faqs: GuideFaq[];
}

export const beforeGuides: BeforeGuide[] = [
  {
    slug: "fate-zero",
    entryId: "fate-zero-1",
    title: "What to Watch Before Fate/Zero",
    description:
      "If you follow StartAnime's Essential path, watch Unlimited Blade Works and the Heaven's Feel films before Fate/Zero. Release order starts earlier.",
    paragraphs: [
      "Fate/Zero is a prequel. It was broadcast in 2011 and 2012, before the 2014 Unlimited Blade Works series and before the Heaven's Feel films. Story order and the order that protects stay-night surprises are not the same thing.",
      "Essential on this site is the surprise-preserving path. Before Fate/Zero, watch Unlimited Blade Works season 1, Unlimited Blade Works season 2, then Heaven's Feel I, II, and III. Zero's two cours come after that, not before.",
      "You can ignore that and start with Fate/Zero. Plenty of people do, because the prequel was animated first and it is a complete war on its own. If you start there, the list below is what you watch afterwards, not before.",
      "Do not watch the 2006 television series as preparation. It mixes routes. It is on the Complete list as its own entry, not as homework for Zero."
    ],
    pathIds: ["fate-ubw-1", "fate-ubw-2", "fate-hf-1", "fate-hf-2", "fate-hf-3"],
    afterword: "Fate/Zero season 2 is the immediate next cour after season 1. Spin-offs such as Apocrypha, Grand Order, and strange Fake are not preparation for it.",
    faqs: [
      {
        q: "Can I start with Fate/Zero anyway?",
        a: "Yes. It aired first and it is a complete war on its own. If you do, the list on this page is what you watch afterwards, not before. Essential still puts Zero after the stay-night routes."
      },
      {
        q: "Does the 2006 series prepare you for Zero?",
        a: "No. It mixes routes. It is on the Complete list as its own entry, not as homework for Zero."
      }
    ]
  },
  {
    slug: "heavens-feel",
    entryId: "fate-hf-1",
    title: "What to Watch Before Heaven's Feel",
    description:
      "Watch both cours of Unlimited Blade Works before the three Heaven's Feel films. Fate/Zero is not required first on the Essential path.",
    paragraphs: [
      "Heaven's Feel is one route of Fate/stay night, told as three films. The films assume you already know the war from the Unlimited Blade Works television series.",
      "Before presage flower, watch Unlimited Blade Works and its second season. Then watch the films in numbered order: presage flower, lost butterfly, spring song. Do not start with the third film.",
      "Fate/Zero is not a prerequisite on this path. It explains the previous war and it spoils discoveries the films still treat as discoveries. Essential places Zero after spring song. If you already watched Zero, you do not need to rewatch it before the films.",
      "The 2010 Unlimited Blade Works movie is an earlier film of a different route. It does not replace the television series as preparation for Heaven's Feel."
    ],
    pathIds: ["fate-ubw-1", "fate-ubw-2"],
    afterword: "After the three films, Essential continues with Fate/Zero. The films are also listed on the movies page so you can find them, not so you watch them twice.",
    faqs: [
      {
        q: "Is Fate/Zero required before Heaven's Feel?",
        a: "Not on this path. Zero explains the previous war and it spoils discoveries the films still treat as discoveries. Essential places it after spring song."
      },
      {
        q: "Does the 2010 Unlimited Blade Works movie replace the series?",
        a: "No. The films assume the 2014 television series, both cours. The 2010 movie is an earlier film of a different route."
      }
    ]
  },
  {
    slug: "naruto-shippuden",
    entryId: "naruto-shippuden",
    title: "What to Watch Before Naruto Shippuden",
    description:
      "Watch the original Naruto series before Shippuden. The films are optional. Filler ranges are cited on the Naruto filler page and stay inside the full episode counts.",
    paragraphs: [
      "Naruto Shippuden is the second television series, not a remake. It starts after the original series' time skip. AniList lists the first series at 220 episodes and Shippuden at 500.",
      "Watch Naruto first. You do not need the theatrical films before Shippuden. They are side stories on the extras list.",
      "Anime Filler List marks 90 episodes of the first series and 203 of Shippuden as filler. The ranges and the hour totals are on the Naruto filler page. The checkbox here is still the whole series, so those episodes are inside it.",
      "Boruto and The Last come after Shippuden, not before it. The Last is an epilogue film. Boruto is the next generation and is not required to finish Shippuden."
    ],
    pathIds: ["naruto-tv"],
    afterword: "After Shippuden, the Complete list offers The Last and then Boruto. Essential stops at Shippuden.",
    faqs: [
      {
        q: "How long is the series before Shippuden?",
        a: "AniList lists the 2002 Naruto series at 220 episodes. That is the whole checkbox, filler included."
      },
      {
        q: "Do the films come before Shippuden?",
        a: "No. They are side stories. The Last and Boruto come after Shippuden, not before it."
      }
    ]
  },
  {
    slug: "boruto",
    entryId: "naruto-boruto",
    title: "What to Watch Before Boruto",
    description:
      "Boruto comes after Naruto and Naruto Shippuden. The Last is an optional epilogue film. The Boruto movie is retold by the television series.",
    paragraphs: [
      "Boruto: Naruto Next Generations is a sequel, not a replacement. AniList lists 293 finished episodes. A second part is on the record as not yet released, with no episode count, and it has no Essential rank.",
      "Before the television series, watch Naruto and Naruto Shippuden. That is the story the sequel assumes. Essential does not include Boruto at all, so this list is for people who want the sequel, not for the default path.",
      "The Last: Naruto the Movie is the epilogue film set after the war. It is worth watching before Boruto if you want the wedding story. It is tagged optional.",
      "Boruto: Naruto the Movie covers ground the television series also covers. You do not need the film if you are going to watch the series. Watching both is optional, not a second continuity you have to reconcile on this page."
    ],
    pathIds: ["naruto-tv", "naruto-shippuden", "naruto-last"],
    afterword: "There is no reviewed Boruto Two Blue Vortex anime to add after episode 293. The Part 2 row is unreviewed until it has a real release.",
    faqs: [
      {
        q: "Is Boruto on the Essential path?",
        a: "No. Essential stops at Shippuden. This page is for people who want the sequel."
      },
      {
        q: "Do I need the Boruto movie and the series?",
        a: "No. The film covers ground the television series also covers. Watching both is optional."
      }
    ]
  },
  {
    slug: "bleach-thousand-year-blood-war",
    entryId: "bleach-tybw-1",
    title: "What to Watch Before Bleach: Thousand-Year Blood War",
    description:
      "Watch the original Bleach television series before the four Thousand-Year Blood War parts. The films are not required.",
    paragraphs: [
      "Thousand-Year Blood War is the anime of the manga's final arc. It is not a remake of the 2004 series. AniList splits it into four seasons of 13, 13, 14, and 10 episodes.",
      "Before the first part, watch the original Bleach series, listed at 366 episodes. This site does not remove filler from that count. A canon-only cut is not published here.",
      "The four films — Memories of Nobody, The DiamondDust Rebellion, Fade to Black, and Hell Verse — are not preparation for the final arc. They stay on the extras list.",
      "After the first part, stay in air order: The Separation, The Conflict, then The Calamity. The Calamity is the 2026 season. Do not start there."
    ],
    pathIds: ["bleach-tv"],
    afterword: "Essential and Complete use the same television order for Bleach. There is no separate Kai-style recut to choose.",
    faqs: [
      {
        q: "Are the Bleach films required first?",
        a: "No. Memories of Nobody, The DiamondDust Rebellion, Fade to Black, and Hell Verse are not preparation for the final arc."
      },
      {
        q: "Is Thousand-Year Blood War a remake?",
        a: "No. It adapts the manga's final arc after the 366-episode series. Watch the four parts in air order, and do not start with The Calamity."
      }
    ]
  },
  {
    slug: "jojo-part-5",
    entryId: "jojo-gw",
    title: "What to Watch Before JoJo Part 5",
    description:
      "JoJo Part 5 is Golden Wind. Watch the 2012 season, Stardust Crusaders, and Diamond is Unbreakable first.",
    paragraphs: [
      "Part 5 is the 2018 series JoJo's Bizarre Adventure: Golden Wind. AniList lists 39 episodes. It is not a spin-off you can drop in beside Part 1.",
      "Before it, watch the 2012 season (Phantom Blood and Battle Tendency in one 26-episode series), both Stardust Crusaders cours, and Diamond is Unbreakable. That is Parts 1 through 4 in the order the television anime released them, which is also the story order.",
      "The 1993 OVA, the 2000 OVA, and the 2007 Phantom Blood film are older adaptations. They are not the version this path uses, and they are not a shortcut to Part 5.",
      "Stone Ocean is Part 6 and comes after Golden Wind. Steel Ball Run is Part 7, a new continuity that started airing in 2026. Neither belongs before Part 5."
    ],
    pathIds: ["jojo-2012", "jojo-sc", "jojo-sc-2", "jojo-diu"],
    afterword: "Golden Wind's own page has the runtime and the exact neighbors. This page is only the prerequisite path.",
    faqs: [
      {
        q: "What is the title of Part 5?",
        a: "JoJo's Bizarre Adventure: Golden Wind, 39 episodes. It is not a spin-off you can start beside Part 1."
      },
      {
        q: "Do the old OVAs replace Parts 1 through 4?",
        a: "No. The 1993 OVA, the 2000 OVA, and the 2007 Phantom Blood film are older adaptations. They are not this path and they are not a shortcut to Part 5."
      }
    ]
  },
  {
    slug: "steel-ball-run",
    entryId: "jojo-sbr-1",
    title: "What to Watch Before Steel Ball Run",
    description:
      "Steel Ball Run is JoJo Part 7, airing in 2026, in a new continuity. The adaptation order still puts Parts 1 through 6 first.",
    paragraphs: [
      "Steel Ball Run is not a sequel inside the same timeline as Jotaro and Jolyne. It is Part 7, set in a different continuity. The anime's first stage is one finished 47-minute episode from March 2026. The next stage was still airing on 1 December 2026, with AniList pointing at a later episode that had not aired yet.",
      "Essential still puts it after Stone Ocean. The adaptation order is the watch order: the 2012 season, Stardust Crusaders and its Egypt cour, Diamond is Unbreakable, Golden Wind, then both Stone Ocean rows AniList actually lists (12 episodes, then 26). This page does not invent a third Stone Ocean season.",
      "You can understand the horse race without Parts 1 through 6. You will miss who the series is answering. This site does not call a cold start the Essential path.",
      "Do not watch the 1990s OVAs as the preparation. They are alternate adaptations of earlier parts."
    ],
    pathIds: ["jojo-2012", "jojo-sc", "jojo-sc-2", "jojo-diu", "jojo-gw", "jojo-so", "jojo-so-2"],
    afterword: "After the first stage, watch the 2nd and 3rd stage entry. Its episode count on this site is the number already behind AniList's next slot, not a forecast of a finished season.",
    faqs: [
      {
        q: "Is Steel Ball Run the same timeline as Jolyne?",
        a: "No. It is a different continuity. Essential still watches it after Stone Ocean, because that is the adaptation order, not because it is a sequel inside the old timeline."
      },
      {
        q: "Had Steel Ball Run finished by December 2026?",
        a: "No. The first stage is one finished episode. The next stage was still airing on 1 December 2026. The row counts episodes already behind AniList's next slot, not a finished season."
      }
    ]
  },
  {
    slug: "dragon-ball-super",
    entryId: "db-super",
    title: "What to Watch Before Dragon Ball Super",
    description:
      "Before Super, Essential uses Dragon Ball, both Kai series, and Daima. The original Z broadcast is the alternate cut, not a second series to add.",
    paragraphs: [
      "Dragon Ball Super is the 131-episode series that follows the Buu saga's era, not a remake of the 1986 show. Battle of Gods and Resurrection F overlap the start of this television series, so they are not also required.",
      "Essential preparation is Dragon Ball (153 episodes), Dragon Ball Z Kai (97), Dragon Ball Z Kai: The Final Chapters (69 on AniList), then Dragon Ball Daima (20). Daima is set after the Buu saga and before Super. That is why it sits in the middle instead of after Super Hero.",
      "If you watched the original Dragon Ball Z broadcast instead of Kai, do not watch Kai as well. They are two cuts of one story. Complete uses the 291-episode Z run in place of Kai. Either cut is enough.",
      "Dragon Ball GT is not preparation for Super. Super does not follow it. Broly and Super Hero come after the Super television series, not before it."
    ],
    pathIds: ["db-original", "db-kai", "db-kai-final", "db-daima"],
    afterword: "Dragon Ball Super: Beerus is a newer series that was already airing in late 2026. It is not part of this prerequisite list and it has no Essential rank yet.",
    faqs: [
      {
        q: "Is GT required before Super?",
        a: "No. Super does not follow GT. Broly and Super Hero come after the Super television series, not before it."
      },
      {
        q: "Do I watch Kai and the original Z broadcast?",
        a: "No. They are two cuts of one story. Essential uses Kai. If you watched the 291-episode broadcast, that is enough."
      }
    ]
  },
  {
    slug: "monogatari-off-and-monster-season",
    entryId: "mono-off",
    title: "What to Watch Before Off & Monster Season",
    description:
      "Watch the Monogatari television order through Zoku Owarimonogatari before Off & Monster Season. Koyomi Vamp does not replace the three Kizumonogatari films.",
    paragraphs: [
      "Off & Monster Season is the 2024 series, 14 episodes on AniList, about stories after Zoku Owarimonogatari. It is not a new starting point.",
      "Essential before it runs Bakemonogatari, the three Kizumonogatari films, Nisemonogatari, Nekomonogatari Black, Second Season, Hanamonogatari, Tsukimonogatari, Owarimonogatari, Koyomimonogatari, Owarimonogatari season 2, and Zoku Owarimonogatari. That is the novel-style order this site uses, with the films early.",
      "If you followed release order instead, the same shows are still the requirement, but the three Kizumonogatari films sit later, after Koyomimonogatari. Either way, finish Zoku before Off & Monster Season.",
      "Koyomi Vamp is a single film that recuts the trilogy. It is not a substitute for the three films, and it is not required before Off & Monster Season. The short Cruel Fairy Tale episode was released during the 14-episode season. Watch it with the season, not years before it. Karen Ogre is dated 31 December 2026 and is not part of this finished prerequisite."
    ],
    pathIds: [
      "mono-bake",
      "mono-kizu-1",
      "mono-kizu-2",
      "mono-kizu-3",
      "mono-nise",
      "mono-neko",
      "mono-second",
      "mono-hana",
      "mono-tsuki",
      "mono-owari",
      "mono-koyomi",
      "mono-owari-2",
      "mono-zoku"
    ],
    afterword: "A strict in-universe timeline would move some Off Season stories centuries earlier. This page does not do that. It would spoil the order the series reveals them.",
    faqs: [
      {
        q: "Does Koyomi Vamp replace the three films?",
        a: "No. It recuts the trilogy. It is not required before Off & Monster Season, and it is not a substitute for the three Kizumonogatari films."
      },
      {
        q: "Is Karen Ogre part of this prerequisite?",
        a: "No. It is dated 31 December 2026 and it is not part of the finished path through Zoku Owarimonogatari."
      }
    ]
  }
];

export const orderGuides: OrderGuide[] = [
  {
    franchise: "fate",
    title: "Fate Chronological Order 2026",
    description:
      "Fate in 2026: route-first order versus release order, and why in-universe chronology is not the Essential list.",
    paragraphs: [
      "Fate does not have one chronology. In-universe, Fate/Zero is the earlier war. On screen, Zero aired in 2011, the Unlimited Blade Works television series aired in 2014 and 2015, and the Heaven's Feel films ran from 2017 to 2020. The 2006 series is a separate, mixed adaptation of the same visual novel.",
      "Essential is not pure chronology. It is route-first, so the stay-night routes play before the prequel that spoils them: Unlimited Blade Works, Heaven's Feel, then Zero. Release order, which is the Complete list, puts the 2006 series and the 2010 film first, then Zero, then the later adaptations.",
      "Spin-offs are outside both of those arguments. Apocrypha, Extra, Case Files, Grand Order, Prisma Illya, and strange Fake do not slot between Heaven's Feel and Zero as missing episodes of one war. strange Fake finished a 13-episode series in early 2026. A follow-up is listed as not yet released and is not given a chronological slot.",
      "If you want the story's calendar, start with Zero. If you want the version this site recommends to a new viewer, do not."
    ],
    leftLabel: "Essential, route-first",
    leftView: "essential",
    rightLabel: "Complete, release order",
    rightView: "complete",
    faqs: [
      {
        q: "Should a first viewing follow Fate's in-universe order?",
        a: "No. In-universe, Zero is the earlier war. Essential starts with Unlimited Blade Works so Zero's reveals come after the stay-night routes."
      },
      {
        q: "Is release order the same as Essential?",
        a: "No. Complete is release order. It starts with the 2006 series and puts Zero in the year it aired."
      }
    ]
  },
  {
    franchise: "monogatari",
    title: "Monogatari Chronological Order 2026",
    description:
      "Monogatari in 2026: novel order versus broadcast order, and why a strict in-universe timeline is not the default list.",
    paragraphs: [
      "Three orders get called chronological, and they are not the same. Broadcast order is the order the anime came out. Novel order is the order the books reveal the stories. In-universe order would open with Kizumonogatari's events, and with parts of Off & Monster Season that happen centuries earlier, before you have any reason to care.",
      "Essential follows the novel-style reveal: Bakemonogatari, then the three Kizumonogatari films, then forward. Hanamonogatari sits after Second Season even though it aired during that broadcast. Complete follows release order, so those films move to 2016 and 2017, after Koyomimonogatari.",
      "Off & Monster Season, finished in 2024, comes after Zoku Owarimonogatari in both of those lists. Karen Ogre is on AniList for 31 December 2026 and is not inserted into either list. Koyomi Vamp, the 2024 recut film, is not a third chronology. It is a recap of the trilogy.",
      "This page will not publish the spoiler timeline that starts in the distant past. That order is a rewatch, and it gives away the series' structure. The two lists below are the ones this site will actually defend."
    ],
    leftLabel: "Essential, novel order",
    leftView: "essential",
    rightLabel: "Complete, release order",
    rightView: "complete",
    faqs: [
      {
        q: "Why isn't the in-universe timeline listed?",
        a: "It opens on events the series is written to reveal later, including parts of Off & Monster Season. This page keeps novel order and broadcast order only."
      },
      {
        q: "Do the two Monogatari orders take the same time?",
        a: "Yes. They are the same shows. Broadcast order moves the Kizumonogatari films later. It does not add episodes."
      }
    ]
  },
  {
    franchise: "toaru",
    title: "Toaru Chronological Order 2026",
    description:
      "Index and Railgun in 2026: the newcomer path, broadcast order, and the timeline cut this site refuses to fake episode by episode.",
    paragraphs: [
      "A Certain Magical Index and A Certain Scientific Railgun overlap. Railgun's first season happens alongside early Index. Railgun S retells the Sisters story from Misaka's side. A strict calendar would move Railgun ahead of Index and would split Railgun S. This site does not publish that split, because it is not sourced episode by episode here.",
      "Essential is a block order for a new viewer: Index, Index II, Railgun, Railgun S, the Endymion film, Index III, Accelerator, Railgun T. Complete is broadcast order, so Railgun falls between Index and Index II, and the film falls just before Railgun S.",
      "Two newer titles are deliberately missing from both lists. A Certain Dark Item was airing in late 2026. Railgun season 4 has no date and no episode count. They stay in the not-reviewed group instead of being assigned a week on the timeline.",
      "Use Essential if you want one spine. Use Complete if you want the years the shows actually premiered. Do not expect a third list of episode numbers for the Sisters overlap."
    ],
    leftLabel: "Essential, newcomer path",
    leftView: "essential",
    rightLabel: "Complete, release order",
    rightView: "complete",
    faqs: [
      {
        q: "Which Index episode should I pause for Railgun?",
        a: "None is published here. The Sisters overlap is not split episode by episode on this site."
      },
      {
        q: "Which Toaru list is for a first time?",
        a: "Essential, with Index first. Complete is the order the shows premiered."
      }
    ]
  },
  {
    franchise: "dragon-ball",
    title: "Dragon Ball Chronological Order 2026",
    description:
      "Dragon Ball in 2026: Kai versus the original Z broadcast, where Daima sits, and why GT is not the chronological sequel.",
    paragraphs: [
      "The story after the 1986 Dragon Ball series was told twice. Dragon Ball Z is the long broadcast, 291 episodes. Dragon Ball Z Kai is the later recut, 97 episodes plus 69 in The Final Chapters on AniList. Chronological order does not mean watching both. Pick one cut.",
      "Essential is the shorter story order: Dragon Ball, Kai, The Final Chapters, Daima, Super, then the Broly film and Super Hero. Daima is after the Buu saga and before Super, which is why a 2024 series sits in front of a 2015 one. Complete swaps Kai for the original Z broadcast and keeps Daima and Super in the same story position.",
      "Battle of Gods and Resurrection F are not extra chapters after Super. The television series already retells them, so they stay off the chronological requirement. Broly and Super Hero do not have television retellings, so they stay after Super.",
      "Dragon Ball GT is an older sequel from 1996. Super does not follow it, and Daima does not lead into it. It is an alternate continuation. Dragon Ball Super: Beerus was airing in December 2026 and has no reviewed slot on this timeline."
    ],
    leftLabel: "Essential, story order with Kai",
    leftView: "essential",
    rightLabel: "Complete, story order with original Z",
    rightView: "complete",
    faqs: [
      {
        q: "Does chronological order mean watching Z and Kai?",
        a: "No. They are two cuts of one story. Essential uses Kai. Complete uses the original broadcast. Pick one."
      },
      {
        q: "Where does GT sit in this chronology?",
        a: "It does not. Super does not follow GT, and Daima does not lead into it. GT stays an optional alternate sequel."
      }
    ]
  },
  {
    franchise: "jojo",
    title: "JoJo Chronological Order 2026",
    description:
      "JoJo through 2026: Parts 1 to 6 match release order. Steel Ball Run is a new continuity, still placed after Stone Ocean.",
    paragraphs: [
      "For Parts 1 through 6, story order and release order are the same. The 2012 season covers Phantom Blood and Battle Tendency. Stardust Crusaders is two cours. Diamond is Unbreakable, Golden Wind, and Stone Ocean follow. AniList splits Stone Ocean into 12 episodes and then 26. This page does not add a part the API did not return.",
      "Steel Ball Run breaks the pattern. It is Part 7 and a different continuity, and it is the anime that was actually airing in 2026: one finished 47-minute first stage, then a second stage whose next episode was still in the future on 1 December 2026. Chronology inside Part 7 is not chronology after Jolyne.",
      "Essential still watches it after Stone Ocean, because that is the adaptation order, not because Johnny Joestar is a descendant you need the previous parts to prove. The older OVAs and the 2007 film are not inserted between parts.",
      "There is no second JoJo chronology to print. The list below is the order. The note is only that Part 7 is a new world inside that order."
    ],
    leftLabel: "Essential and release order",
    leftView: "essential",
    rightLabel: "Complete, same seasons",
    rightView: "complete",
    faqs: [
      {
        q: "Is there a second JoJo chronology?",
        a: "Not on this page. Parts 1 through 6 match release order. Steel Ball Run is a new continuity, and the watch order still places it after Stone Ocean."
      },
      {
        q: "Can Steel Ball Run go before Phantom Blood?",
        a: "You can follow the race without the earlier parts. This chronology does not put it first. Essential watches Parts 1 through 6, then Part 7."
      }
    ]
  },
  {
    franchise: "naruto",
    title: "Naruto Chronological Order 2026",
    description:
      "Naruto story order in 2026 matches the two television series. Films are not spliced in, and filler is not cut.",
    paragraphs: [
      "The television chronology is simple: Naruto, then Naruto Shippuden. AniList lists 220 and 500 episodes. The shows aired in that order, and the story is in that order. There is no Kai-style recut to choose instead.",
      "A community filler list for Naruto and Shippuden is on the Naruto filler page at /filler/naruto/. Those ranges sit inside the 220 and 500 episode totals. The films stay off to the side instead of being inserted after a numbered episode, because neither AniList nor Anime Filler List gives The Last or the other films a pause point.",
      "After the war, story order continues with The Last, then Boruto. Essential does not require either. Boruto's 293 episodes are finished. Part 2 and the Naruto × Ninku crossover are not yet released and are not given a year in this order.",
      "So the chronology this page will defend is the two television series, in full, and then an optional epilogue. It is not a hidden canon list."
    ],
    leftLabel: "Essential, the two series",
    leftView: "essential",
    rightLabel: "Complete, plus the epilogue",
    rightView: "complete",
    faqs: [
      {
        q: "Does chronological order cut the filler?",
        a: "No. Naruto stays 220 episodes and Shippuden stays 500. The filler ranges are a separate page, inside those totals."
      },
      {
        q: "Where do the movies go in the chronology?",
        a: "They are not inserted after an episode number. The Last comes after Shippuden on the Complete list only, and it is optional."
      }
    ]
  }
];
