const presetTabBtn = document.getElementById("presetTabBtn");
const statsTabBtn = document.getElementById("statsTabBtn");

const presetSection = document.getElementById("presetSection");
const statsSection = document.getElementById("statsSection");

const presetCharacterInput = document.getElementById("presetCharacterInput");
const presetClassSelect = document.getElementById("presetClassSelect");
const addPresetCharacterBtn = document.getElementById("addPresetCharacterBtn");

const resetPresetBtn = document.getElementById("resetPresetBtn");
const clearPresetBtn = document.getElementById("clearPresetBtn");

const presetTrackerArea = document.getElementById("presetTrackerArea");
const presetProgress = document.getElementById("presetProgress");

const expansionFilter = document.getElementById("expansionFilter");
const searchInput = document.getElementById("searchInput");
const showCollectedToggle = document.getElementById("showCollectedToggle");

const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const saveBox = document.getElementById("saveBox");

const statsArea = document.getElementById("statsArea");
const sourceFilter = document.getElementById("sourceFilter");

const classIcons = {
  "Mage": "🧙",
  "Warrior": "⚔️",
  "Druid": "🌿",
  "Paladin": "🔨",
  "Hunter": "🏹",
  "Rogue": "🗡️",
  "Priest": "✨",
  "Warlock": "💀",
  "Shaman": "⚡",
  "Monk": "🍃",
  "Demon Hunter": "😈",
  "Death Knight": "❄️",
  "Evoker": "🐉"
};

const presetFarms = [
  {
    name: "Deathcharger's Reins",
    raid: "Stratholme",
    expansion: "Classic",
    difficulty: "Dungeon",
    frequency: "Daily",
    drop: "1%",
    routeOrder: 1,
    icon: "💀",
    link: "https://www.wowhead.com/item=13335/deathchargers-reins"
  },
  {
    name: "Red Qiraji Battle Tank",
    raid: "Temple of Ahn'Qiraj",
    expansion: "Classic",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "Rare",
    routeOrder: 2,
    icon: "🪲",
    link: "https://www.wowhead.com/item=21321/red-qiraji-resonating-crystal"
  },

  {
    name: "Fiery Warhorse",
    raid: "Karazhan",
    expansion: "The Burning Crusade",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 3,
    icon: "🐴",
    link: "https://www.wowhead.com/item=30480/fiery-warhorses-reins"
  },
  {
    name: "Ashes of Al'ar",
    raid: "Tempest Keep",
    expansion: "The Burning Crusade",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1.7%",
    routeOrder: 4,
    icon: "🔥",
    link: "https://www.wowhead.com/item=32458/ashes-of-alar"
  },
  {
    name: "Raven Lord",
    raid: "Sethekk Halls",
    expansion: "The Burning Crusade",
    difficulty: "Heroic Dungeon",
    frequency: "Daily",
    drop: "1.5%",
    routeOrder: 5,
    icon: "🐦",
    link: "https://www.wowhead.com/item=32768/reins-of-the-raven-lord"
  },
  {
    name: "Swift White Hawkstrider",
    raid: "Magisters' Terrace",
    expansion: "The Burning Crusade",
    difficulty: "Heroic Dungeon",
    frequency: "Daily",
    drop: "4%",
    routeOrder: 6,
    icon: "🦅",
    link: "https://www.wowhead.com/item=35513/swift-white-hawkstrider"
  },

  {
    name: "Azure Drake",
    raid: "Eye of Eternity",
    expansion: "Wrath of the Lich King",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "4%",
    routeOrder: 7,
    icon: "🐉",
    link: "https://www.wowhead.com/item=43952/reins-of-the-azure-drake"
  },
  {
    name: "Blue Drake",
    raid: "Eye of Eternity",
    expansion: "Wrath of the Lich King",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "4%",
    routeOrder: 8,
    icon: "🐉",
    link: "https://www.wowhead.com/item=43953/reins-of-the-blue-drake"
  },
  {
    name: "Grand Black War Mammoth",
    raid: "Vault of Archavon",
    expansion: "Wrath of the Lich King",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 9,
    icon: "🐘",
    link: "https://www.wowhead.com/item=43959/reins-of-the-grand-black-war-mammoth"
  },
  {
    name: "Blue Proto-Drake",
    raid: "Utgarde Pinnacle",
    expansion: "Wrath of the Lich King",
    difficulty: "Heroic Dungeon",
    frequency: "Daily",
    drop: "1%",
    routeOrder: 10,
    icon: "🐉",
    link: "https://www.wowhead.com/item=44151/reins-of-the-blue-proto-drake"
  },
  {
    name: "Onyxian Drake",
    raid: "Onyxia's Lair",
    expansion: "Wrath of the Lich King",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 11,
    icon: "🐲",
    link: "https://www.wowhead.com/item=49636/reins-of-the-onyxian-drake"
  },
  {
    name: "Mimiron's Head",
    raid: "Ulduar",
    expansion: "Wrath of the Lich King",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 12,
    icon: "⚙️",
    link: "https://www.wowhead.com/item=45693/mimirons-head"
  },
  {
    name: "Invincible",
    raid: "Icecrown Citadel",
    expansion: "Wrath of the Lich King",
    difficulty: "Heroic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 13,
    icon: "💀",
    link: "https://www.wowhead.com/item=50818/invincibles-reins"
  },

  {
    name: "Vitreous Stone Drake",
    raid: "The Stonecore",
    expansion: "Cataclysm",
    difficulty: "Dungeon",
    frequency: "Daily",
    drop: "1%",
    routeOrder: 14,
    icon: "🪨",
    link: "https://www.wowhead.com/item=63043/reins-of-the-vitreous-stone-drake"
  },
  {
    name: "Drake of the North Wind",
    raid: "Vortex Pinnacle",
    expansion: "Cataclysm",
    difficulty: "Dungeon",
    frequency: "Daily",
    drop: "1%",
    routeOrder: 15,
    icon: "🌪️",
    link: "https://www.wowhead.com/item=63040/reins-of-the-drake-of-the-north-wind"
  },
  {
    name: "Drake of the South Wind",
    raid: "Throne of the Four Winds",
    expansion: "Cataclysm",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 16,
    icon: "🌬️",
    link: "https://www.wowhead.com/item=63041/reins-of-the-drake-of-the-south-wind"
  },
  {
    name: "Flametalon of Alysrazor",
    raid: "Firelands",
    expansion: "Cataclysm",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "2%",
    routeOrder: 17,
    icon: "🔥",
    link: "https://www.wowhead.com/item=71665/flametalon-of-alysrazor"
  },
  {
    name: "Pureblood Fire Hawk",
    raid: "Firelands",
    expansion: "Cataclysm",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 18,
    icon: "🔥",
    link: "https://www.wowhead.com/item=69224/smoldering-egg-of-millagazor"
  },
  {
    name: "Blazing Drake",
    raid: "Dragon Soul",
    expansion: "Cataclysm",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 19,
    icon: "🐉",
    link: "https://www.wowhead.com/item=77067/reins-of-the-blazing-drake"
  },
  {
    name: "Experiment 12-B",
    raid: "Dragon Soul",
    expansion: "Cataclysm",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 20,
    icon: "🧪",
    link: "https://www.wowhead.com/item=78919/experiment-12-b"
  },
  {
    name: "Life-Binder's Handmaiden",
    raid: "Dragon Soul",
    expansion: "Cataclysm",
    difficulty: "Heroic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 21,
    icon: "🐉",
    link: "https://www.wowhead.com/item=77069/life-binders-handmaiden"
  },

  {
    name: "Astral Cloud Serpent (Elegon)",
    raid: "Mogu'shan Vaults",
    expansion: "Mists of Pandaria",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 22,
    icon: "✨",
    link: "https://www.wowhead.com/item=87777/reins-of-the-astral-cloud-serpent"
  },
  {
    name: "Spawn of Horridon",
    raid: "Throne of Thunder",
    expansion: "Mists of Pandaria",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 23,
    icon: "🦖",
    link: "https://www.wowhead.com/item=93666/spawn-of-horridon"
  },
  {
    name: "Clutch of Ji-Kun",
    raid: "Throne of Thunder",
    expansion: "Mists of Pandaria",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 24,
    icon: "🪶",
    link: "https://www.wowhead.com/item=95059/clutch-of-ji-kun"
  },
  {
    name: "Kor'kron Juggernaut",
    raid: "Siege of Orgrimmar",
    expansion: "Mists of Pandaria",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 25,
    icon: "🦂",
    link: "https://www.wowhead.com/item=104253/kor-kron-juggernaut"
  },
  {
    name: "Heavenly Onyx Cloud Serpent",
    raid: "Sha of Anger",
    expansion: "Mists of Pandaria",
    difficulty: "World Boss",
    frequency: "Weekly",
    drop: "Very Rare",
    routeOrder: 26,
    icon: "☁️",
    link: "https://www.wowhead.com/item=87771/reins-of-the-heavenly-onyx-cloud-serpent"
  },
  {
    name: "Son of Galleon",
    raid: "Galleon",
    expansion: "Mists of Pandaria",
    difficulty: "World Boss",
    frequency: "Weekly",
    drop: "Very Rare",
    routeOrder: 27,
    icon: "🐲",
    link: "https://www.wowhead.com/item=89783/son-of-galleons-saddle"
  },
  {
    name: "Cobalt Primordial Direhorn",
    raid: "Nalak",
    expansion: "Mists of Pandaria",
    difficulty: "World Boss",
    frequency: "Weekly",
    drop: "Very Rare",
    routeOrder: 28,
    icon: "🦕",
    link: "https://www.wowhead.com/item=95057/reins-of-the-cobalt-primordial-direhorn"
  },
  {
    name: "Thundering Onyx Cloud Serpent",
    raid: "Huolon",
    expansion: "Mists of Pandaria",
    difficulty: "Rare Spawn",
    frequency: "Daily",
    drop: "Rare",
    routeOrder: 29,
    icon: "⚡",
    link: "https://www.wowhead.com/item=104269/reins-of-the-thundering-onyx-cloud-serpent"
  },

  {
    name: "Solar Spirehawk",
    raid: "Rukhmar",
    expansion: "Warlords of Draenor",
    difficulty: "World Boss",
    frequency: "Weekly",
    drop: "Very Rare",
    routeOrder: 30,
    icon: "☀️",
    link: "https://www.wowhead.com/item=116771/solar-spirehawk"
  },
  {
    name: "Felsteel Annihilator",
    raid: "Hellfire Citadel",
    expansion: "Warlords of Draenor",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 31,
    icon: "🤖",
    link: "https://www.wowhead.com/item=123890/felsteel-annihilator"
  },
  {
    name: "Garn Nighthowl",
    raid: "Nok-Karosh",
    expansion: "Warlords of Draenor",
    difficulty: "Rare Spawn",
    frequency: "Farmable",
    drop: "Rare",
    routeOrder: 32,
    icon: "🐺",
    link: "https://www.wowhead.com/item=116794/garn-nighthowl"
  },

  {
    name: "Midnight",
    raid: "Return to Karazhan",
    expansion: "Legion",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 33,
    icon: "🐎",
    link: "https://www.wowhead.com/item=142236/midnights-eternal-reins"
  },
  {
    name: "Smoldering Ember Wyrm",
    raid: "Return to Karazhan",
    expansion: "Legion",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "20%",
    routeOrder: 34,
    icon: "🔥",
    link: "https://www.wowhead.com/item=142552/smoldering-ember-wyrm"
  },
  {
    name: "Abyss Worm",
    raid: "Tomb of Sargeras",
    expansion: "Legion",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 35,
    icon: "🐍",
    link: "https://www.wowhead.com/item=143643/abyss-worm"
  },
  {
    name: "Antoran Charhound",
    raid: "Antorus, the Burning Throne",
    expansion: "Legion",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 36,
    icon: "🐕",
    link: "https://www.wowhead.com/item=152816/antoran-charhound"
  },
  {
    name: "Shackled Ur'zul",
    raid: "Antorus, the Burning Throne",
    expansion: "Legion",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 37,
    icon: "👁️",
    link: "https://www.wowhead.com/item=152789/shackled-urzuls-harness"
  },

  {
    name: "Mummified Raptor Skull",
    raid: "Kings' Rest",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 38,
    icon: "🦖",
    link: "https://www.wowhead.com/item=159921/mummified-raptor-skull"
  },
  {
    name: "Sharkbait",
    raid: "Freehold",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 39,
    icon: "🦜",
    link: "https://www.wowhead.com/item=159842/sharkbait"
  },
  {
    name: "Underrot Crawg",
    raid: "Underrot",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 40,
    icon: "🦎",
    link: "https://www.wowhead.com/item=160829/underrot-crawg-harness"
  },
  {
    name: "G.M.O.D.",
    raid: "Battle of Dazar'alor",
    expansion: "Battle for Azeroth",
    difficulty: "Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 41,
    icon: "🤖",
    link: "https://www.wowhead.com/item=166518/g-m-o-d"
  },
  {
    name: "Glacial Tidestorm",
    raid: "Battle of Dazar'alor",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 42,
    icon: "❄️",
    link: "https://www.wowhead.com/item=166705/glacial-tidestorm"
  },
  {
    name: "Mechagon Peacekeeper",
    raid: "Operation: Mechagon",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 43,
    icon: "🤖",
    link: "https://www.wowhead.com/item=168826/mechagon-peacekeeper"
  },
  {
    name: "Aerial Unit R-21/X",
    raid: "Operation: Mechagon",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 44,
    icon: "🚁",
    link: "https://www.wowhead.com/item=168830/aerial-unit-r-21-x"
  },
  {
    name: "Mollie",
    raid: "Dunegorger Kraulok",
    expansion: "Battle for Azeroth",
    difficulty: "World Boss",
    frequency: "Weekly",
    drop: "Very Rare",
    routeOrder: 45,
    icon: "🦙",
    link: "https://www.wowhead.com/item=174842/slightly-damp-pile-of-fur"
  },
  {
    name: "Ny'alotha Allseer",
    raid: "Ny'alotha, the Waking City",
    expansion: "Battle for Azeroth",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 46,
    icon: "👁️",
    link: "https://www.wowhead.com/item=174872/nyalotha-allseer"
  },

  {
    name: "Marrowfang",
    raid: "Necrotic Wake",
    expansion: "Shadowlands",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 47,
    icon: "🦴",
    link: "https://www.wowhead.com/item=181819/marrowfangs-reins"
  },
  {
    name: "Cartel Master's Gearglider",
    raid: "Tazavesh",
    expansion: "Shadowlands",
    difficulty: "Mythic Dungeon",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 48,
    icon: "🛸",
    link: "https://www.wowhead.com/item=186638/cartel-masters-gearglider"
  },
  {
    name: "Vengeance",
    raid: "Sanctum of Domination",
    expansion: "Shadowlands",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 49,
    icon: "🦇",
    link: "https://www.wowhead.com/item=186642/venges-reins"
  },
  {
    name: "Zereth Overseer",
    raid: "Sepulcher of the First Ones",
    expansion: "Shadowlands",
    difficulty: "Mythic Raid",
    frequency: "Weekly",
    drop: "1%",
    routeOrder: 50,
    icon: "🔮",
    link: "https://www.wowhead.com/item=190768/fractal-cypher-of-the-zereth-overseer"
  }
];

let presetCharacters = JSON.parse(localStorage.getItem("presetCharacters")) || [];
let presetCompleted = JSON.parse(localStorage.getItem("presetCompleted")) || {};
let collectedMounts = JSON.parse(localStorage.getItem("collectedMounts")) || {};
let collapsedGroups = JSON.parse(localStorage.getItem("collapsedGroups")) || {};

function getWeeklyResetKey() {
  const today = new Date();
  const day = today.getDay();
  const resetDate = new Date(today);
  const daysSinceTuesday = (day - 2 + 7) % 7;

  resetDate.setDate(today.getDate() - daysSinceTuesday);
  resetDate.setHours(0, 0, 0, 0);

  return "week-" + resetDate.toDateString();
}

function checkWeeklyReset() {
  const currentWeek = getWeeklyResetKey();
  const savedWeek = localStorage.getItem("savedWeek");

  if (savedWeek !== currentWeek) {
    presetCompleted = {};

    localStorage.setItem("presetCompleted", JSON.stringify(presetCompleted));
    localStorage.setItem("savedWeek", currentWeek);
  }
}

function savePresetData() {
  localStorage.setItem("presetCharacters", JSON.stringify(presetCharacters));
  localStorage.setItem("presetCompleted", JSON.stringify(presetCompleted));
  localStorage.setItem("collectedMounts", JSON.stringify(collectedMounts));
  localStorage.setItem("collapsedGroups", JSON.stringify(collapsedGroups));
}

function showTab(tabName) {
  presetSection.classList.add("hidden");
  statsSection.classList.add("hidden");

  presetTabBtn.classList.remove("active-tab");
  statsTabBtn.classList.remove("active-tab");

  if (tabName === "preset") {
    presetSection.classList.remove("hidden");
    presetTabBtn.classList.add("active-tab");
  }

  if (tabName === "stats") {
    statsSection.classList.remove("hidden");
    statsTabBtn.classList.add("active-tab");
    renderStats();
  }
}

function renderProgress(area, completedCount, totalCount) {
  if (totalCount === 0) {
    area.innerHTML = "";
    return;
  }

  const percent = Math.round((completedCount / totalCount) * 100);

  area.innerHTML = `
    <div class="progress-box">
      <strong>${completedCount} / ${totalCount} completed</strong>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${percent}%"></div>
      </div>
      <p>${percent}% done this week</p>
    </div>
  `;
}

function getCharacterName(character) {
  if (typeof character === "string") {
    return character;
  }

  return character.name;
}

function getCharacterClass(character) {
  if (typeof character === "string") {
    return "Mage";
  }

  return character.className || "Mage";
}

function displayCharacter(character) {
  const className = getCharacterClass(character);
  const icon = classIcons[className] || "⭐";
  return `<span class="class-icon">${icon}</span>${getCharacterName(character)} <span class="farm-info">(${className})</span>`;
}

function getFilteredFarms() {
  const selectedExpansion = expansionFilter.value;
  const selectedSource = sourceFilter.value;
  const searchText = searchInput.value.toLowerCase();
  const showCollected = showCollectedToggle.checked;

  return presetFarms.filter(function(farm) {
    const matchesExpansion =
      selectedExpansion === "All" || farm.expansion === selectedExpansion;

    const matchesSource =
      selectedSource === "All" || farm.difficulty.includes(selectedSource);

    const matchesSearch =
      farm.name.toLowerCase().includes(searchText) ||
      farm.raid.toLowerCase().includes(searchText) ||
      farm.expansion.toLowerCase().includes(searchText) ||
      farm.difficulty.toLowerCase().includes(searchText) ||
      farm.frequency.toLowerCase().includes(searchText);

    const isCollected = collectedMounts[farm.name] === true;
    const shouldShow = showCollected || !isCollected;

    return matchesExpansion && matchesSource && matchesSearch && shouldShow;
  });
}

function groupFarmsByExpansion(farms) {
  const groups = {};

  farms.forEach(function(farm) {
    if (!groups[farm.expansion]) {
      groups[farm.expansion] = [];
    }

    groups[farm.expansion].push(farm);
  });

  return groups;
}

function renderPresetTracker() {
  const filteredFarms = getFilteredFarms();
  const total = presetCharacters.length * filteredFarms.length;
  let done = 0;

  presetCharacters.forEach(function(character) {
    const characterName = getCharacterName(character);

    filteredFarms.forEach(function(farm) {
      const key = characterName + "-" + farm.name;

      if (presetCompleted[key]) {
        done++;
      }
    });
  });

  renderProgress(presetProgress, done, total);

  if (presetCharacters.length === 0) {
    presetTrackerArea.innerHTML = `
      <div class="empty-message">
        Add at least one character to start using the preset mount database.
      </div>
    `;
    return;
  }

  if (filteredFarms.length === 0) {
    presetTrackerArea.innerHTML = `
      <div class="empty-message">
        No farms match your search/filter. Turn on "Show collected mounts" if needed.
      </div>
    `;
    return;
  }

  const groups = groupFarmsByExpansion(filteredFarms);
  let html = "";

  Object.keys(groups).forEach(function(expansion) {
    const isCollapsed = collapsedGroups[expansion];

    html += `
      <div class="expansion-title" data-expansion="${expansion}">
        ${isCollapsed ? "▶" : "▼"} ${expansion}
      </div>
    `;

    if (!isCollapsed) {
      html += `<div class="table-box"><table>`;
      html += `<tr><th>Character</th>`;

      groups[expansion].forEach(function(farm) {
        const isCollected = collectedMounts[farm.name] === true;

        html += `
          <th>
            <div>${farm.icon} ${farm.name}</div>
            <div class="farm-info">${farm.raid}</div>
            <div class="farm-info">Drop: ${farm.drop}</div>
            <div class="tag-row">
              <span class="tag">${farm.difficulty}</span>
              <span class="tag">${farm.frequency}</span>
            </div>
            <div class="farm-info">
              <a href="${farm.link}" target="_blank">Wowhead</a>
            </div>
            <button class="collect-btn ${isCollected ? "collected-btn" : ""}" data-farm="${farm.name}">
              ${isCollected ? "Collected" : "Mark Collected"}
            </button>
          </th>
        `;
      });

      html += `<th>Remove Character</th></tr>`;

      presetCharacters.forEach(function(character, characterIndex) {
        const characterName = getCharacterName(character);
        html += `<tr><td>${displayCharacter(character)}</td>`;

        groups[expansion].forEach(function(farm) {
          const key = characterName + "-" + farm.name;
          const checked = presetCompleted[key] ? "checked" : "";

          html += `
            <td>
              <input type="checkbox" class="preset-check" data-character="${characterName}" data-farm="${farm.name}" ${checked}>
            </td>
          `;
        });

        html += `
          <td>
            <button class="delete-btn preset-character-delete" data-index="${characterIndex}">
              Remove
            </button>
          </td>
        `;

        html += `</tr>`;
      });

      html += `</table></div>`;
    }
  });

  presetTrackerArea.innerHTML = html;

  document.querySelectorAll(".preset-check").forEach(function(box) {
    box.addEventListener("change", function() {
      const key = box.dataset.character + "-" + box.dataset.farm;
      presetCompleted[key] = box.checked;
      savePresetData();
      renderPresetTracker();
    });
  });

  document.querySelectorAll(".preset-character-delete").forEach(function(button) {
    button.addEventListener("click", function() {
      presetCharacters.splice(button.dataset.index, 1);
      savePresetData();
      renderPresetTracker();
    });
  });

  document.querySelectorAll(".expansion-title").forEach(function(title) {
    title.addEventListener("click", function() {
      const expansion = title.dataset.expansion;
      collapsedGroups[expansion] = !collapsedGroups[expansion];
      savePresetData();
      renderPresetTracker();
    });
  });

  document.querySelectorAll(".collect-btn").forEach(function(button) {
    button.addEventListener("click", function() {
      const farmName = button.dataset.farm;
      collectedMounts[farmName] = !collectedMounts[farmName];
      savePresetData();
      renderPresetTracker();
    });
  });
}

function addPresetCharacter() {
  const name = presetCharacterInput.value.trim();
  const className = presetClassSelect.value;

  if (name === "") {
    alert("Type a character name first.");
    return;
  }

  const alreadyExists = presetCharacters.some(function(character) {
    return getCharacterName(character) === name;
  });

  if (alreadyExists) {
    alert("That character is already added.");
    return;
  }

  presetCharacters.push({ name: name, className: className });
  presetCharacterInput.value = "";
  savePresetData();
  renderPresetTracker();
}

function resetPresetCheckboxes() {
  presetCompleted = {};
  savePresetData();
  renderPresetTracker();
}

function clearPresetTracker() {
  if (confirm("Clear preset characters and checkmarks?")) {
    presetCharacters = [];
    presetCompleted = {};
    savePresetData();
    renderPresetTracker();
  }
}

function renderStats() {
  const totalPresetFarms = presetFarms.length;
  const collectedCount = Object.values(collectedMounts).filter(Boolean).length;
  const uncollectedCount = totalPresetFarms - collectedCount;

  const presetTotalRuns = presetCharacters.length * getFilteredFarms().length;
  let presetDone = 0;

  presetCharacters.forEach(function(character) {
    const characterName = getCharacterName(character);

    getFilteredFarms().forEach(function(farm) {
      const key = characterName + "-" + farm.name;

      if (presetCompleted[key]) {
        presetDone++;
      }
    });
  });

  const presetRemaining = presetTotalRuns - presetDone;

  statsArea.innerHTML = `
    <div class="stat-grid">
      <div class="stat-card">
        <strong>${presetCharacters.length}</strong>
        Preset Characters
      </div>

      <div class="stat-card">
        <strong>${presetDone}</strong>
        Preset Runs Done
      </div>

      <div class="stat-card">
        <strong>${presetRemaining}</strong>
        Preset Runs Left
      </div>

      <div class="stat-card">
        <strong>${collectedCount}</strong>
        Collected Mounts
      </div>

      <div class="stat-card">
        <strong>${uncollectedCount}</strong>
        Uncollected Mounts
      </div>
  `;
}

function exportSave() {
  const saveData = {
    presetCharacters,
    presetCompleted,
    collectedMounts,
    collapsedGroups
  };

  saveBox.value = JSON.stringify(saveData);
}

function importSave() {
  try {
    const importedData = JSON.parse(saveBox.value);

    presetCharacters = importedData.presetCharacters || [];
    presetCompleted = importedData.presetCompleted || {};
    collectedMounts = importedData.collectedMounts || {};
    collapsedGroups = importedData.collapsedGroups || {};

    savePresetData();

    renderPresetTracker();
    renderStats();

    alert("Save imported successfully.");
  } catch (error) {
    alert("Invalid save data.");
  }
}

presetTabBtn.addEventListener("click", function() {
  showTab("preset");
});

statsTabBtn.addEventListener("click", function() {
  showTab("stats");
});

addPresetCharacterBtn.addEventListener("click", addPresetCharacter);
resetPresetBtn.addEventListener("click", resetPresetCheckboxes);
clearPresetBtn.addEventListener("click", clearPresetTracker);

sourceFilter.addEventListener("change", renderPresetTracker);

expansionFilter.addEventListener("change", renderPresetTracker);
searchInput.addEventListener("input", renderPresetTracker);
showCollectedToggle.addEventListener("change", renderPresetTracker);

exportBtn.addEventListener("click", exportSave);
importBtn.addEventListener("click", importSave);

presetCharacterInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addPresetCharacter();
  }
});

checkWeeklyReset();
renderPresetTracker();