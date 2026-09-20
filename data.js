/*
  data.js - the static "database" for the tracker.

  Nothing here changes while you use the site; it is just the list of mounts.
  script.js reads these constants and builds the page from them.

  Each farm has:
    id          short unique code (used as the save key, so never rename one)
    name        the mount's name
    location    the raid / dungeon / boss you go to
    expansion   which expansion it belongs to (must match EXPANSIONS below)
    type        Raid | Dungeon | World Boss | Rare Spawn
    difficulty  "", "Heroic" or "Mythic"
    lockout     how often the game lets you attempt it (Weekly, Daily, Farmable)
    drop        rough drop chance
    icon        an emoji, used instead of game art
    link        Wowhead page for the mount
*/

const EXPANSIONS = [
  { name: "Classic",                 short: "Classic",  accent: "#c9a25a" },
  { name: "The Burning Crusade",     short: "TBC",      accent: "#6fd36f" },
  { name: "Wrath of the Lich King",  short: "Wrath",    accent: "#6fb7e6" },
  { name: "Cataclysm",               short: "Cata",     accent: "#f08a3c" },
  { name: "Mists of Pandaria",       short: "MoP",      accent: "#5bc9a4" },
  { name: "Warlords of Draenor",     short: "WoD",      accent: "#d9603b" },
  { name: "Legion",                  short: "Legion",   accent: "#a9d84a" },
  { name: "Battle for Azeroth",      short: "BfA",      accent: "#5d8fe0" },
  { name: "Shadowlands",             short: "SL",       accent: "#b79bea" }
];

const SOURCE_TYPES = ["Raid", "Dungeon", "World Boss", "Rare Spawn"];

// color = the class colour players know from the game's UI
const CLASSES = {
  "Death Knight": { icon: "❄️", color: "#c41e3a" },
  "Demon Hunter": { icon: "😈", color: "#c060e8" },
  "Druid":        { icon: "🌿", color: "#ff7c0a" },
  "Evoker":       { icon: "🐉", color: "#33a08a" },
  "Hunter":       { icon: "🏹", color: "#aad372" },
  "Mage":         { icon: "🧙", color: "#3fc7eb" },
  "Monk":         { icon: "🍃", color: "#00e88a" },
  "Paladin":      { icon: "🔨", color: "#f48cba" },
  "Priest":       { icon: "✨", color: "#e8e8e8" },
  "Rogue":        { icon: "🗡️", color: "#fff468" },
  "Shaman":       { icon: "⚡", color: "#3d8bff" },
  "Warlock":      { icon: "💀", color: "#9a9bf0" },
  "Warrior":      { icon: "⚔️", color: "#c69b6d" }
};

const FARMS = [
  // Classic
  { id: "deathchargers-reins", name: "Deathcharger's Reins", location: "Stratholme", expansion: "Classic", type: "Dungeon", difficulty: "", lockout: "Daily", drop: "1%", icon: "💀", link: "https://www.wowhead.com/item=13335/deathchargers-reins" },
  { id: "red-qiraji-battle-tank", name: "Red Qiraji Battle Tank", location: "Temple of Ahn'Qiraj", expansion: "Classic", type: "Raid", difficulty: "", lockout: "Weekly", drop: "Rare", icon: "🪲", link: "https://www.wowhead.com/item=21321/red-qiraji-resonating-crystal" },

  // The Burning Crusade
  { id: "fiery-warhorse", name: "Fiery Warhorse", location: "Karazhan", expansion: "The Burning Crusade", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐴", link: "https://www.wowhead.com/item=30480/fiery-warhorses-reins" },
  { id: "ashes-of-alar", name: "Ashes of Al'ar", location: "Tempest Keep", expansion: "The Burning Crusade", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1.7%", icon: "🔥", link: "https://www.wowhead.com/item=32458/ashes-of-alar" },
  { id: "raven-lord", name: "Raven Lord", location: "Sethekk Halls", expansion: "The Burning Crusade", type: "Dungeon", difficulty: "Heroic", lockout: "Daily", drop: "1.5%", icon: "🐦", link: "https://www.wowhead.com/item=32768/reins-of-the-raven-lord" },
  { id: "swift-white-hawkstrider", name: "Swift White Hawkstrider", location: "Magisters' Terrace", expansion: "The Burning Crusade", type: "Dungeon", difficulty: "Heroic", lockout: "Daily", drop: "4%", icon: "🦅", link: "https://www.wowhead.com/item=35513/swift-white-hawkstrider" },

  // Wrath of the Lich King
  { id: "azure-drake", name: "Azure Drake", location: "Eye of Eternity", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "", lockout: "Weekly", drop: "4%", icon: "🐉", link: "https://www.wowhead.com/item=43952/reins-of-the-azure-drake" },
  { id: "blue-drake", name: "Blue Drake", location: "Eye of Eternity", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "", lockout: "Weekly", drop: "4%", icon: "🐉", link: "https://www.wowhead.com/item=43953/reins-of-the-blue-drake" },
  { id: "grand-black-war-mammoth", name: "Grand Black War Mammoth", location: "Vault of Archavon", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐘", link: "https://www.wowhead.com/item=43959/reins-of-the-grand-black-war-mammoth" },
  { id: "blue-proto-drake", name: "Blue Proto-Drake", location: "Utgarde Pinnacle", expansion: "Wrath of the Lich King", type: "Dungeon", difficulty: "Heroic", lockout: "Daily", drop: "1%", icon: "🐉", link: "https://www.wowhead.com/item=44151/reins-of-the-blue-proto-drake" },
  { id: "onyxian-drake", name: "Onyxian Drake", location: "Onyxia's Lair", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐲", link: "https://www.wowhead.com/item=49636/reins-of-the-onyxian-drake" },
  { id: "mimirons-head", name: "Mimiron's Head", location: "Ulduar", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "⚙️", link: "https://www.wowhead.com/item=45693/mimirons-head" },
  { id: "invincible", name: "Invincible", location: "Icecrown Citadel", expansion: "Wrath of the Lich King", type: "Raid", difficulty: "Heroic", lockout: "Weekly", drop: "1%", icon: "💀", link: "https://www.wowhead.com/item=50818/invincibles-reins" },

  // Cataclysm
  { id: "vitreous-stone-drake", name: "Vitreous Stone Drake", location: "The Stonecore", expansion: "Cataclysm", type: "Dungeon", difficulty: "", lockout: "Daily", drop: "1%", icon: "🪨", link: "https://www.wowhead.com/item=63043/reins-of-the-vitreous-stone-drake" },
  { id: "drake-of-the-north-wind", name: "Drake of the North Wind", location: "Vortex Pinnacle", expansion: "Cataclysm", type: "Dungeon", difficulty: "", lockout: "Daily", drop: "1%", icon: "🌪️", link: "https://www.wowhead.com/item=63040/reins-of-the-drake-of-the-north-wind" },
  { id: "drake-of-the-south-wind", name: "Drake of the South Wind", location: "Throne of the Four Winds", expansion: "Cataclysm", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🌬️", link: "https://www.wowhead.com/item=63041/reins-of-the-drake-of-the-south-wind" },
  { id: "flametalon-of-alysrazor", name: "Flametalon of Alysrazor", location: "Firelands", expansion: "Cataclysm", type: "Raid", difficulty: "", lockout: "Weekly", drop: "2%", icon: "🔥", link: "https://www.wowhead.com/item=71665/flametalon-of-alysrazor" },
  { id: "pureblood-fire-hawk", name: "Pureblood Fire Hawk", location: "Firelands", expansion: "Cataclysm", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🔥", link: "https://www.wowhead.com/item=69224/smoldering-egg-of-millagazor" },
  { id: "blazing-drake", name: "Blazing Drake", location: "Dragon Soul", expansion: "Cataclysm", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐉", link: "https://www.wowhead.com/item=77067/reins-of-the-blazing-drake" },
  { id: "experiment-12-b", name: "Experiment 12-B", location: "Dragon Soul", expansion: "Cataclysm", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🧪", link: "https://www.wowhead.com/item=78919/experiment-12-b" },
  { id: "life-binders-handmaiden", name: "Life-Binder's Handmaiden", location: "Dragon Soul", expansion: "Cataclysm", type: "Raid", difficulty: "Heroic", lockout: "Weekly", drop: "1%", icon: "🐉", link: "https://www.wowhead.com/item=77069/life-binders-handmaiden" },

  // Mists of Pandaria
  { id: "astral-cloud-serpent", name: "Astral Cloud Serpent (Elegon)", location: "Mogu'shan Vaults", expansion: "Mists of Pandaria", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "✨", link: "https://www.wowhead.com/item=87777/reins-of-the-astral-cloud-serpent" },
  { id: "spawn-of-horridon", name: "Spawn of Horridon", location: "Throne of Thunder", expansion: "Mists of Pandaria", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🦖", link: "https://www.wowhead.com/item=93666/spawn-of-horridon" },
  { id: "clutch-of-ji-kun", name: "Clutch of Ji-Kun", location: "Throne of Thunder", expansion: "Mists of Pandaria", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🪶", link: "https://www.wowhead.com/item=95059/clutch-of-ji-kun" },
  { id: "korkron-juggernaut", name: "Kor'kron Juggernaut", location: "Siege of Orgrimmar", expansion: "Mists of Pandaria", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦂", link: "https://www.wowhead.com/item=104253/kor-kron-juggernaut" },
  { id: "heavenly-onyx-cloud-serpent", name: "Heavenly Onyx Cloud Serpent", location: "Sha of Anger", expansion: "Mists of Pandaria", type: "World Boss", difficulty: "", lockout: "Weekly", drop: "Very Rare", icon: "☁️", link: "https://www.wowhead.com/item=87771/reins-of-the-heavenly-onyx-cloud-serpent" },
  { id: "son-of-galleon", name: "Son of Galleon", location: "Galleon", expansion: "Mists of Pandaria", type: "World Boss", difficulty: "", lockout: "Weekly", drop: "Very Rare", icon: "🐲", link: "https://www.wowhead.com/item=89783/son-of-galleons-saddle" },
  { id: "cobalt-primordial-direhorn", name: "Cobalt Primordial Direhorn", location: "Nalak", expansion: "Mists of Pandaria", type: "World Boss", difficulty: "", lockout: "Weekly", drop: "Very Rare", icon: "🦕", link: "https://www.wowhead.com/item=95057/reins-of-the-cobalt-primordial-direhorn" },
  { id: "thundering-onyx-cloud-serpent", name: "Thundering Onyx Cloud Serpent", location: "Huolon", expansion: "Mists of Pandaria", type: "Rare Spawn", difficulty: "", lockout: "Daily", drop: "Rare", icon: "⚡", link: "https://www.wowhead.com/item=104269/reins-of-the-thundering-onyx-cloud-serpent" },

  // Warlords of Draenor
  { id: "solar-spirehawk", name: "Solar Spirehawk", location: "Rukhmar", expansion: "Warlords of Draenor", type: "World Boss", difficulty: "", lockout: "Weekly", drop: "Very Rare", icon: "☀️", link: "https://www.wowhead.com/item=116771/solar-spirehawk" },
  { id: "felsteel-annihilator", name: "Felsteel Annihilator", location: "Hellfire Citadel", expansion: "Warlords of Draenor", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🤖", link: "https://www.wowhead.com/item=123890/felsteel-annihilator" },
  { id: "garn-nighthowl", name: "Garn Nighthowl", location: "Nok-Karosh", expansion: "Warlords of Draenor", type: "Rare Spawn", difficulty: "", lockout: "Farmable", drop: "Rare", icon: "🐺", link: "https://www.wowhead.com/item=116794/garn-nighthowl" },

  // Legion
  { id: "midnight", name: "Midnight", location: "Return to Karazhan", expansion: "Legion", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🐎", link: "https://www.wowhead.com/item=142236/midnights-eternal-reins" },
  { id: "smoldering-ember-wyrm", name: "Smoldering Ember Wyrm", location: "Return to Karazhan", expansion: "Legion", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "20%", icon: "🔥", link: "https://www.wowhead.com/item=142552/smoldering-ember-wyrm" },
  { id: "abyss-worm", name: "Abyss Worm", location: "Tomb of Sargeras", expansion: "Legion", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐍", link: "https://www.wowhead.com/item=143643/abyss-worm" },
  { id: "antoran-charhound", name: "Antoran Charhound", location: "Antorus, the Burning Throne", expansion: "Legion", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🐕", link: "https://www.wowhead.com/item=152816/antoran-charhound" },
  { id: "shackled-urzul", name: "Shackled Ur'zul", location: "Antorus, the Burning Throne", expansion: "Legion", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "👁️", link: "https://www.wowhead.com/item=152789/shackled-urzuls-harness" },

  // Battle for Azeroth
  { id: "mummified-raptor-skull", name: "Mummified Raptor Skull", location: "Kings' Rest", expansion: "Battle for Azeroth", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦖", link: "https://www.wowhead.com/item=159921/mummified-raptor-skull" },
  { id: "sharkbait", name: "Sharkbait", location: "Freehold", expansion: "Battle for Azeroth", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦜", link: "https://www.wowhead.com/item=159842/sharkbait" },
  { id: "underrot-crawg", name: "Underrot Crawg", location: "Underrot", expansion: "Battle for Azeroth", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦎", link: "https://www.wowhead.com/item=160829/underrot-crawg-harness" },
  { id: "g-m-o-d", name: "G.M.O.D.", location: "Battle of Dazar'alor", expansion: "Battle for Azeroth", type: "Raid", difficulty: "", lockout: "Weekly", drop: "1%", icon: "🤖", link: "https://www.wowhead.com/item=166518/g-m-o-d" },
  { id: "glacial-tidestorm", name: "Glacial Tidestorm", location: "Battle of Dazar'alor", expansion: "Battle for Azeroth", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "❄️", link: "https://www.wowhead.com/item=166705/glacial-tidestorm" },
  { id: "mechagon-peacekeeper", name: "Mechagon Peacekeeper", location: "Operation: Mechagon", expansion: "Battle for Azeroth", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🤖", link: "https://www.wowhead.com/item=168826/mechagon-peacekeeper" },
  { id: "aerial-unit-r-21-x", name: "Aerial Unit R-21/X", location: "Operation: Mechagon", expansion: "Battle for Azeroth", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🚁", link: "https://www.wowhead.com/item=168830/aerial-unit-r-21-x" },
  { id: "mollie", name: "Mollie", location: "Dunegorger Kraulok", expansion: "Battle for Azeroth", type: "World Boss", difficulty: "", lockout: "Weekly", drop: "Very Rare", icon: "🦙", link: "https://www.wowhead.com/item=174842/slightly-damp-pile-of-fur" },
  { id: "nyalotha-allseer", name: "Ny'alotha Allseer", location: "Ny'alotha, the Waking City", expansion: "Battle for Azeroth", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "👁️", link: "https://www.wowhead.com/item=174872/nyalotha-allseer" },

  // Shadowlands
  { id: "marrowfang", name: "Marrowfang", location: "Necrotic Wake", expansion: "Shadowlands", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦴", link: "https://www.wowhead.com/item=181819/marrowfangs-reins" },
  { id: "cartel-masters-gearglider", name: "Cartel Master's Gearglider", location: "Tazavesh", expansion: "Shadowlands", type: "Dungeon", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🛸", link: "https://www.wowhead.com/item=186638/cartel-masters-gearglider" },
  { id: "vengeance", name: "Vengeance", location: "Sanctum of Domination", expansion: "Shadowlands", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🦇", link: "https://www.wowhead.com/item=186642/venges-reins" },
  { id: "zereth-overseer", name: "Zereth Overseer", location: "Sepulcher of the First Ones", expansion: "Shadowlands", type: "Raid", difficulty: "Mythic", lockout: "Weekly", drop: "1%", icon: "🔮", link: "https://www.wowhead.com/item=190768/fractal-cypher-of-the-zereth-overseer" }
];
