
// ===== LINKS =====
window.LINKS = {
  donate: "#",
  get: "#",
  apply: "#",
  tiktok: "#",
  youtube: "#"
};

// ===== PACKS =====
window.PACKS = [

  // ===== STARTER PACK =====
  {
    id: "starter-pack",
    name: "Starter Pack",
    tagline: "Free Starter Collection",
    price: 0,
    was: 0,
    badge: "FREE",
    isNew: true,
    hero: "CID_028_Athena_Commando_F",
    colors: ["#28d17c", "#20a4ff"],
    description: "New to Rewind? Get started with the free Starter Pack! Receive 1,000 V-Bucks, one outfit and one pickaxe.",
    includes: [
      "1,000 V-Bucks",
      "1 Fortnite outfit",
      "1 Fortnite pickaxe",
      "Free starter rewards"
    ],
    all: false,
    cids: [
      // STARTER OUTFIT
      "CID_028_Athena_Commando_F",

      // STARTER PICKAXE
      "Pickaxe_ID_038_Carrot"
    ],
    vbucks: 1000,
    claimOnce: true
  },

  // ===== ULTIMATE LOCKER =====
  {
    id: "ultimate-locker",
    name: "Ultimate Locker",
    tagline: "7,146 cosmetics",
    price: 40,
    was: 60,
    badge: "19% OFF",
    isNew: true,
    hero: "CID_A_215_Athena_Commando_F_SunriseCastle_48TIZ",
    colors: ["#c13bff", "#2ff5f0"],
    description: "The complete collection: Diamond Locker and the Backported Bundle in one pack, the biggest pack in the store.",
    includes: [
      "7,146 cosmetics: 1,643 outfits, 1,297 music packs, 950 back blings, 771 emotes, 687 pickaxes and more",
      "The Ultimate Locker role on the Rewind Discord",
      "Priority queue",
      "A username change once a day",
      "Create your own clan"
    ],
    all: true,
    cids: []
  },

  // ===== REWINDMAS LOCKER =====
  {
    id: "rewindmas-locker",
    name: "Rewindmas Locker",
    tagline: "The Christmas Collection",
    price: 9.99,
    was: 19.99,
    badge: "50% OFF",
    isNew: true,
    hero: "CID_050_Athena_Commando_M_HolidayNutcracker",
    colors: ["#e52b3e", "#32d17d"],
    description: "Celebrate Rewindmas with a huge festive collection packed with Christmas outfits, Winterfest cosmetics, holiday accessories and winter-themed items.",
    includes: [
      "Christmas and Winterfest outfits",
      "Festive back blings",
      "Christmas emotes and dances",
      "Holiday pickaxes and harvesting tools",
      "Christmas and winter-themed gliders",
      "Festive wraps and weapon cosmetics",
      "Christmas sprays and emoticons",
      "Holiday loading screens",
      "Christmas music packs",
      "Winter-themed cosmetics and extras"
    ],
    seasonal: "christmas",
    all: false,
    cids: [
      // CHRISTMAS OUTFITS
      "CID_045_Athena_Commando_M_HolidaySweater",
      "CID_046_Athena_Commando_F_HolidaySweater",
      "CID_047_Athena_Commando_F_HolidayReindeer",
      "CID_048_Athena_Commando_F_HolidayGingerbread",
      "CID_049_Athena_Commando_M_HolidayGingerbread",
      "CID_050_Athena_Commando_M_HolidayNutcracker",
      "CID_051_Athena_Commando_M_HolidayElf",
      "CID_968_Athena_Commando_M_TeriyakiFishElf",
      "CID_969_Athena_Commando_M_SnowmanFashion",
      "CID_978_Athena_Commando_M_FancyCandy",
      "CID_979_Athena_Commando_M_Snowboarder",
      "CID_980_Athena_Commando_F_Elf",
      "CID_981_Athena_Commando_M_JonesyHoliday",
      "CID_982_Athena_Commando_M_DriftWinter",
      "CID_983_Athena_Commando_F_CupidWinter",
      "CID_A_029_Athena_Commando_M_LlamaHeroWinter_C83TZ",

      // CHRISTMAS EMOTES
      "EID_Snowball",
      "EID_Festive",
      "EID_SnowAngel",
      "EID_Holiday",
      "EID_Snowman",
      "EID_JingleBells",
      "EID_DiscoBrawl",
      "EID_WinterWonder",
      "EID_CandyCane",
      "EID_SleighRide",
      "EID_NeverGonna",
      "EID_Tidy",

      // CHRISTMAS PICKAXES
      "Pickaxe_ID_294_CandyCane",
      "Pickaxe_ID_324_NorthPole",
      "Pickaxe_ID_325_FestivePugMale",
      "Pickaxe_ID_330_HolidayTimeMale",
      "Pickaxe_ID_334_SweaterWeatherMale",
      "Pickaxe_ID_038_Carrot",
      "Pickaxe_ID_046_Candy",

      // CHRISTMAS BACK BLINGS
      "BID_444_FestivePug",
      "BID_424_SnowGlobe",

      // CHRISTMAS GLIDERS
      "Glider_ID_024_Snowman",
      "Glider_ID_025_Holiday",
      "Glider_ID_026_CandyCane",
      "Glider_ID_027_Snowflake",
      "Glider_ID_028_Winter",
      "Glider_ID_029_Reindeer",
      "Glider_ID_030_Festive",
      "Glider_ID_031_Snowfall",

      // CHRISTMAS SPRAYS
      "SPID_067_GGSnowman",
      "SPID_069_BagOfCoal",
      "SPID_070_Hohoho",
      "SPID_075_MeltingSnowman",
      "SPID_082_Ornament",
      "SPID_083_Winter"
    ]
  },

  // ===== BACKPORTED BUNDLE =====
  {
    id: "backported-bundle",
    name: "Backported Bundle",
    tagline: "Random Cosmetics Collection",
    price: 10,
    was: 20,
    badge: "50% OFF",
    isNew: true,
    hero: "CID_031_Athena_Commando_M_Retro",
    colors: ["#2878ff", "#8b35e8"],
    description: "A collection of Fortnite outfits, emotes and pickaxes.",
    includes: [
      "Classic Fortnite outfits",
      "Multiple emotes",
      "Multiple pickaxes",
      "A selection of Fortnite cosmetics"
    ],
    all: false,
    cids: [
      // OUTFITS
      "CID_020_Athena_Commando_M",
      "CID_021_Athena_Commando_F",
      "CID_022_Athena_Commando_F",
      "CID_023_Athena_Commando_F",
      "CID_024_Athena_Commando_F",
      "CID_025_Athena_Commando_M",
      "CID_026_Athena_Commando_M",
      "CID_027_Athena_Commando_F",
      "CID_028_Athena_Commando_F",
      "CID_029_Athena_Commando_F_Halloween",
      "CID_030_Athena_Commando_M_Halloween",
      "CID_031_Athena_Commando_M_Retro",

      // EMOTES
      "EID_NeverGonna",
      "EID_Tidy",
      "EID_TrueLove",
      "EID_KissKiss",
      "EID_Heartsign",
      "EID_Suspenders",
      "EID_HotPink",
      "EID_Comrade_6O5AK",
      "EID_Downward_8GZUA",
      "EID_Haste1_T98Z9",

      // PICKAXES
      "Pickaxe_ID_038_Carrot",
      "Pickaxe_ID_039_TacticalBlack",
      "Pickaxe_ID_040_Pizza",
      "Pickaxe_ID_041_PajamaParty",
      "Pickaxe_ID_042_CircuitBreaker",
      "Pickaxe_ID_043_OrbitingPlanets",
      "Pickaxe_ID_044_TacticalUrbanHammer",
      "Pickaxe_ID_045_Valor",
      "Pickaxe_ID_046_Candy",
      "Pickaxe_ID_047_CarbideBlue",
      "Pickaxe_ID_048_CarbideBlack",
      "Pickaxe_ID_049_Metal",
      "Pickaxe_ID_050_Graffiti",
      "Pickaxe_ID_051_NeonGlow",
      "Pickaxe_ID_052_Hazmat",
      "Pickaxe_ID_053_Deco",
      "Pickaxe_ID_054_FilmCamera",
      "Pickaxe_ID_055_Stop",
      "Pickaxe_ID_056_Venus",
      "Pickaxe_ID_057_Jailbird"
    ]
  },

  // ===== OG BUNDLE =====
  {
    id: "og-bundle",
    name: "OG Bundle",
    tagline: "Original Fortnite Collection",
    price: 5,
    was: 10,
    badge: "50% OFF",
    isNew: true,
    hero: "CID_028_Athena_Commando_F",
    colors: ["#d69b35", "#57351c"],
    description: "A collection celebrating classic Fortnite outfits, emotes and harvesting tools.",
    includes: [
      "Classic Fortnite outfits",
      "OG emotes",
      "Classic pickaxes",
      "Original Fortnite cosmetics"
    ],
    all: false,
    cids: [
      // OUTFITS
      "CID_028_Athena_Commando_F",
      "CID_029_Athena_Commando_F_Halloween",
      "CID_030_Athena_Commando_M_Halloween",
      "CID_031_Athena_Commando_M_Retro",
      "CID_032_Athena_Commando_M_Medieval",
      "CID_033_Athena_Commando_F_Medieval",
      "CID_034_Athena_Commando_F_Medieval",
      "CID_035_Athena_Commando_M_Medieval",

      // EMOTES
      "EID_NeverGonna",
      "EID_Tidy",
      "EID_TrueLove",
      "EID_KissKiss",
      "EID_Heartsign",
      "EID_Suspenders",

      // PICKAXES
      "Pickaxe_ID_038_Carrot",
      "Pickaxe_ID_039_TacticalBlack",
      "Pickaxe_ID_040_Pizza",
      "Pickaxe_ID_042_CircuitBreaker",
      "Pickaxe_ID_045_Valor",
      "Pickaxe_ID_049_Metal",
      "Pickaxe_ID_055_Stop",
      "Pickaxe_ID_057_Jailbird",
      "Pickaxe_ID_059_DarkEagle",
      "Pickaxe_ID_060_DarkNinja",
      "Pickaxe_ID_061_WWIIPilot",
      "Pickaxe_ID_062_Soccer",
      "Pickaxe_ID_064_Gumshoe",
      "Pickaxe_ID_065_SpeedyRed",
      "Pickaxe_ID_067_Taxi",
      "Pickaxe_ID_068_Drift",
      "Pickaxe_ID_069_DarkViking",
      "Pickaxe_ID_070_Viking"
    ]
  }

];
