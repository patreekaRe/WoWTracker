"use strict";

/*
  WoW Weekly Mount Tracker
  Plain JavaScript, no libraries. Needs data.js loaded first (FARMS, EXPANSIONS, CLASSES...).

  How the file is organised:
    1. Helpers            small tools used everywhere
    2. Weekly reset       working out when the last / next reset was
    3. Saved state        the one object that holds everything, and load / save
    4. Progress maths     counting finished runs
    5. Rendering          turning state into HTML (DOM) on the page
    6. Actions            what happens when you click, type or press keys
    7. Start-up
*/

/* ==========================================================================
   1. HELPERS
   ========================================================================== */

const $ = (selector) => document.querySelector(selector);

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const WEEK_MS = 7 * DAY_MS;

const MAX_CHARACTERS = 30;
const MAX_NAME_LENGTH = 24;

/*
  h() builds an element:  h("button", { class: "btn", onclick: fn }, "Click me")
  Text is added with append(), which treats it as plain text, never as HTML.
  That is what makes character names safe to display.
*/
function h(tag, props, ...children) {
  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;

    if (key === "class") {
      el.className = value;
    } else if (key === "checked") {
      el.checked = value;
    } else if (key.startsWith("on")) {
      el.addEventListener(key.slice(2), value);
    } else {
      el.setAttribute(key, value === true ? "" : value);
    }
  }

  addChildren(el, children);
  return el;
}

function addChildren(el, children) {
  for (const child of children) {
    if (Array.isArray(child)) addChildren(el, child);
    else if (child !== null && child !== undefined && child !== false) el.append(child);
  }
}

function newId() {
  // Always starts with "c" so an id can never be a special word like "__proto__".
  return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Lower-case and drop apostrophes so "ahnqiraj" finds "Ahn'Qiraj".
function fold(text) {
  return String(text).toLowerCase().replace(/['’]/g, "");
}

function plural(count, word) {
  return count + " " + word + (count === 1 ? "" : "s");
}

let toastTimer = null;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4500);
}

/* ==========================================================================
   2. WEEKLY RESET
   ========================================================================== */

/*
  Reset day/hour are in UTC. getUTCDay(): Sunday = 0, Monday = 1, Tuesday = 2, Wednesday = 3.
*/
const RESET_SCHEDULE = {
  US: { day: 2, hour: 15, label: "Tuesday 15:00 UTC" },
  EU: { day: 3, hour: 4, label: "Wednesday 04:00 UTC" }
};

// The most recent reset moment at or before `now`, as a timestamp in ms.
function getLastReset(now, region) {
  const schedule = RESET_SCHEDULE[region] || RESET_SCHEDULE.US;
  const date = new Date(now);
  const daysSinceResetDay = (date.getUTCDay() - schedule.day + 7) % 7;

  let reset = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate() - daysSinceResetDay,
    schedule.hour
  );

  // On reset day but before the reset hour? Then the last reset was a week ago.
  if (reset > now) reset -= WEEK_MS;
  return reset;
}

function getNextReset(now, region) {
  return getLastReset(now, region) + WEEK_MS;
}

function formatCountdown(ms) {
  const totalMinutes = Math.max(0, Math.floor(ms / MINUTE_MS));
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) return days + "d " + hours + "h " + minutes + "m";
  if (hours > 0) return hours + "h " + minutes + "m";
  return minutes + "m";
}

function formatLocalTime(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });
}

/*
  Called on start-up, every 30 seconds, and when you come back to the tab.
  If a reset has happened since the one we last saw, weekly checkmarks are cleared.
  Returns true only if checkmarks were actually cleared.
*/
function applyWeeklyReset(now) {
  const lastReset = getLastReset(now, state.region);
  if (state.lastReset >= lastReset) return false;

  const hadCheckmarks = Object.keys(state.completed).length > 0;
  state.completed = {};
  state.lastReset = lastReset;
  saveState();
  return hadCheckmarks;
}

/* ==========================================================================
   3. SAVED STATE
   ========================================================================== */

/*
  Everything the user has changed lives in this one object, and it is saved as one
  piece of JSON in localStorage:

    characters : [{ id, name, className }]
    completed  : { characterId: { farmId: true } }   weekly checkmarks
    collected  : { farmId: true }                     mounts you already own
    collapsed  : { "Expansion name": true }           collapsed sections
    region     : "US" | "EU"
    lastReset  : timestamp of the last weekly reset this browser has seen
    tab        : "tracker" | "stats"
*/
const STORAGE_KEY = "wowMountTracker.v2";
const FARM_IDS = new Set(FARMS.map((farm) => farm.id));
const EXPANSION_NAMES = new Set(EXPANSIONS.map((exp) => exp.name));

let storageWarned = false;
const memoryStore = {}; // fallback if the browser blocks localStorage

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return key in memoryStore ? memoryStore[key] : null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    memoryStore[key] = value;
    if (!storageWarned) {
      storageWarned = true;
      showToast("This browser is blocking saving, so your progress will be lost when you close the page.");
    }
  }
}

function readJson(key) {
  try {
    return JSON.parse(storageGet(key));
  } catch (error) {
    return null; // missing or corrupted data: behave as if there is none
  }
}

function defaultState(now) {
  return {
    characters: [],
    completed: {},
    collected: {},
    collapsed: {},
    region: "US",
    lastReset: getLastReset(now, "US"),
    tab: "tracker"
  };
}

/*
  Turns ANY object (from localStorage or from a pasted import) into a clean state.
  Unknown mounts, odd characters, wrong types and duplicates are simply dropped, so
  bad data can never break the page.
*/
function normalizeState(raw, now) {
  const source = raw && typeof raw === "object" ? raw : {};
  const clean = defaultState(now);

  const usedIds = new Set();
  const usedNames = new Set();

  if (Array.isArray(source.characters)) {
    for (const item of source.characters) {
      if (clean.characters.length >= MAX_CHARACTERS) break;

      const name = String((item && item.name) || "").trim().slice(0, MAX_NAME_LENGTH);
      if (!name || usedNames.has(name.toLowerCase())) continue;

      let id = item.id;
      if (typeof id !== "string" || !/^c[a-z0-9]{3,30}$/.test(id) || usedIds.has(id)) id = newId();

      usedIds.add(id);
      usedNames.add(name.toLowerCase());
      clean.characters.push({
        id: id,
        name: name,
        className: Object.hasOwn(CLASSES, item.className) ? item.className : "Mage"
      });
    }
  }

  const completed = source.completed && typeof source.completed === "object" ? source.completed : {};
  for (const character of clean.characters) {
    const marks = completed[character.id];
    if (!marks || typeof marks !== "object") continue;

    const kept = {};
    for (const farmId of Object.keys(marks)) {
      if (FARM_IDS.has(farmId) && marks[farmId] === true) kept[farmId] = true;
    }
    if (Object.keys(kept).length > 0) clean.completed[character.id] = kept;
  }

  const collected = source.collected && typeof source.collected === "object" ? source.collected : {};
  for (const farmId of FARM_IDS) {
    if (collected[farmId] === true) clean.collected[farmId] = true;
  }

  const collapsed = source.collapsed && typeof source.collapsed === "object" ? source.collapsed : {};
  for (const name of EXPANSION_NAMES) {
    if (collapsed[name] === true) clean.collapsed[name] = true;
  }

  if (source.region === "US" || source.region === "EU") clean.region = source.region;
  if (source.tab === "stats") clean.tab = "stats";
  clean.lastReset = Number.isFinite(source.lastReset) ? source.lastReset : getLastReset(now, clean.region);

  return clean;
}

/*
  The first version of this site saved data under different keys and used mount NAMES
  as keys ("Wonderful-Fiery Warhorse"). This converts that old format so nobody loses
  their progress.
*/
function migrateLegacy(old) {
  const oldCharacters = Array.isArray(old.presetCharacters) ? old.presetCharacters : [];
  const oldCompleted = old.presetCompleted && typeof old.presetCompleted === "object" ? old.presetCompleted : {};
  const oldCollected = old.collectedMounts && typeof old.collectedMounts === "object" ? old.collectedMounts : {};

  const characters = [];
  const completed = {};

  for (const item of oldCharacters) {
    const name = typeof item === "string" ? item : item && item.name;
    if (!name) continue;

    const id = newId();
    characters.push({ id: id, name: name, className: item && item.className });

    for (const farm of FARMS) {
      if (oldCompleted[name + "-" + farm.name] === true) {
        completed[id] = completed[id] || {};
        completed[id][farm.id] = true;
      }
    }
  }

  const collected = {};
  for (const farm of FARMS) {
    if (oldCollected[farm.name] === true) collected[farm.id] = true;
  }

  return { characters: characters, completed: completed, collected: collected, collapsed: old.collapsedGroups };
}

function loadState(now) {
  const saved = readJson(STORAGE_KEY);
  if (saved) return normalizeState(saved, now);

  // No new-style save: look for the old format.
  const old = {
    presetCharacters: readJson("presetCharacters"),
    presetCompleted: readJson("presetCompleted"),
    collectedMounts: readJson("collectedMounts"),
    collapsedGroups: readJson("collapsedGroups")
  };

  if (!Array.isArray(old.presetCharacters)) return defaultState(now);

  const migrated = normalizeState(migrateLegacy(old), now);

  // Old checkmarks only survive if they were made this week (the old site stored the
  // date of that week's Tuesday as "week-<date>").
  const savedWeek = storageGet("savedWeek");
  const weekStart = savedWeek ? new Date(savedWeek.replace("week-", "")).getTime() : NaN;
  if (!(weekStart > migrated.lastReset - 2 * DAY_MS)) migrated.completed = {};

  return migrated;
}

function saveState() {
  storageSet(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState(Date.now());

/* ==========================================================================
   4. PROGRESS MATHS
   ========================================================================== */

const isDone = (characterId, farmId) => Boolean(state.completed[characterId] && state.completed[characterId][farmId]);
const isCollected = (farmId) => state.collected[farmId] === true;
const characterCount = () => state.characters.length;

// Mounts you already own don't need weekly runs, so they are left out of the counts.
const farmsToRun = () => FARMS.filter((farm) => !isCollected(farm.id));

// { done, total } counting one run per character per farm.
function countRuns(characters, farms) {
  let done = 0;
  for (const character of characters) {
    for (const farm of farms) {
      if (isDone(character.id, farm.id)) done++;
    }
  }
  return { done: done, total: characters.length * farms.length };
}

const percent = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 100));

/* ==========================================================================
   5. RENDERING
   ========================================================================== */

function progressBar(done, total, label) {
  const pct = percent(done, total);
  return h(
    "div",
    {
      class: "bar" + (total > 0 && pct === 100 ? " complete" : ""),
      role: "progressbar",
      "aria-label": label,
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": String(pct),
      "aria-valuetext": done + " of " + total + " (" + pct + "%)"
    },
    h("div", { class: "bar-fill", style: "width:" + pct + "%" })
  );
}

function classColorStyle(className) {
  const info = CLASSES[className] || CLASSES["Mage"];
  return "--class-color:" + info.color;
}

function classIcon(className) {
  return (CLASSES[className] || CLASSES["Mage"]).icon;
}

function renderResetBanner() {
  const now = Date.now();
  const next = getNextReset(now, state.region);

  $("#resetCountdown").textContent = "in " + formatCountdown(next - now);
  $("#resetLocal").textContent =
    RESET_SCHEDULE[state.region].label + " · " + formatLocalTime(next) + " your time";

  for (const radio of document.querySelectorAll('input[name="region"]')) {
    radio.checked = radio.value === state.region;
  }
}

function renderRoster() {
  const roster = $("#roster");
  const farms = farmsToRun();

  if (characterCount() === 0) {
    roster.replaceChildren(
      h(
        "li",
        { class: "empty" },
        h("p", null, "No characters yet. Add one above to start ticking off runs, or just look around with some sample data."),
        h("button", { type: "button", class: "btn", onclick: loadSampleData }, "Load sample data")
      )
    );
    return;
  }

  roster.replaceChildren(
    ...state.characters.map((character) => {
      const { done, total } = countRuns([character], farms);

      return h(
        "li",
        { class: "roster-item", style: classColorStyle(character.className) },
        h(
          "div",
          { class: "roster-top" },
          h("span", { class: "roster-name" }, h("span", { "aria-hidden": "true" }, classIcon(character.className) + " "), character.name),
          h(
            "button",
            {
              type: "button",
              class: "icon-btn",
              "data-fk": "rm:" + character.id,
              "aria-label": "Remove " + character.name,
              onclick: () => removeCharacter(character.id)
            },
            "✕"
          )
        ),
        h("div", { class: "roster-class" }, character.className),
        progressBar(done, total, character.name + " weekly progress"),
        h("div", { class: "roster-count" }, done + " / " + total + " runs this week")
      );
    })
  );
}

function renderOverall() {
  const body = $("#overallBody");
  const farms = farmsToRun();

  if (characterCount() === 0) {
    body.replaceChildren(h("p", { class: "muted" }, "Add a character to see your weekly progress."));
    return;
  }

  if (farms.length === 0) {
    body.replaceChildren(h("p", null, "🏆 You have collected every mount in the list. Nothing left to farm!"));
    return;
  }

  const { done, total } = countRuns(state.characters, farms);
  body.replaceChildren(
    h(
      "p",
      { class: "overall-line" },
      h("strong", null, done + " / " + total),
      " runs done across " + plural(characterCount(), "character") + " · " + percent(done, total) + "%"
    ),
    progressBar(done, total, "Overall weekly progress")
  );
}

/* ---- Filters ---- */

function filtersActive() {
  return (
    $("#searchInput").value.trim() !== "" ||
    $("#expansionFilter").value !== "All" ||
    $("#typeFilter").value !== "All"
  );
}

function farmMatchesSearch(farm, terms) {
  const exp = EXPANSIONS.find((e) => e.name === farm.expansion);
  const haystack = fold(
    [farm.name, farm.location, farm.expansion, exp.short, farm.type, farm.difficulty, farm.lockout].join(" ")
  );
  return terms.every((term) => haystack.includes(term));
}

function getVisibleFarms() {
  const expansion = $("#expansionFilter").value;
  const type = $("#typeFilter").value;
  const showCollected = $("#showCollected").checked;
  const terms = fold($("#searchInput").value).split(/\s+/).filter(Boolean);

  return FARMS.filter((farm) => {
    if (expansion !== "All" && farm.expansion !== expansion) return false;
    if (type !== "All" && farm.type !== type) return false;
    if (!showCollected && isCollected(farm.id)) return false;
    return farmMatchesSearch(farm, terms);
  });
}

/* ---- The mount list ---- */

function renderFarmCard(farm) {
  const collected = isCollected(farm.id);
  const typeText = (farm.difficulty ? farm.difficulty + " " : "") + farm.type;

  const head = h(
    "div",
    { class: "card-head" },
    h("span", { class: "mount-icon", "aria-hidden": "true" }, farm.icon),
    h(
      "div",
      { class: "card-title" },
      h("h4", null, farm.name),
      h(
        "p",
        { class: "tags" },
        h("span", { class: "tag type-" + farm.type.toLowerCase().replace(" ", "-") }, typeText),
        h("span", { class: "tag" }, farm.lockout),
        h("span", { class: "tag" }, "Drop: " + farm.drop)
      )
    ),
    h(
      "div",
      { class: "card-actions" },
      h(
        "a",
        {
          class: "wowhead",
          href: farm.link,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": farm.name + " on Wowhead (opens in a new tab)"
        },
        "Wowhead ↗"
      ),
      h(
        "button",
        {
          type: "button",
          class: "collect-btn",
          "aria-pressed": String(collected),
          "data-fk": "col:" + farm.id,
          onclick: () => toggleCollected(farm.id)
        },
        h("span", { class: "box", "aria-hidden": "true" }),
        "Collected",
        h("span", { class: "sr-only" }, " " + farm.name)
      )
    )
  );

  let runs = null;
  if (!collected && characterCount() > 0) {
    runs = h(
      "div",
      { class: "runs", role: "group", "aria-label": "Done this week: " + farm.name },
      state.characters.map((character) =>
        h(
          "label",
          { class: "chip", style: classColorStyle(character.className) },
          h("input", {
            type: "checkbox",
            checked: isDone(character.id, farm.id),
            "data-fk": "chk:" + character.id + ":" + farm.id,
            onchange: (event) => setDone(character.id, farm.id, event.target.checked)
          }),
          h("span", { class: "chip-text" }, h("span", { "aria-hidden": "true" }, classIcon(character.className) + " "), character.name)
        )
      )
    );
  }

  return h("li", { class: "mount-card" + (collected ? " is-collected" : "") }, head, runs);
}

function renderLocationGroup(location, farms) {
  // Progress for a location counts ALL its mounts you still need, not just the filtered ones.
  const needed = farmsToRun().filter((farm) => farm.location === location);
  const { done, total } = countRuns(state.characters, needed);

  let progress = null;
  if (needed.length === 0) {
    progress = h("span", { class: "loc-done" }, "✓ All collected");
  } else if (characterCount() > 0) {
    progress = h(
      "span",
      { class: "loc-progress" },
      h("span", { class: "loc-count" }, done + " / " + total),
      progressBar(done, total, location + " weekly progress")
    );
  }

  return h(
    "section",
    { class: "location" },
    h("div", { class: "location-head" }, h("h3", null, location), progress),
    h("ul", { class: "mount-list" }, farms.map(renderFarmCard))
  );
}

function renderExpansion(expansion, farms) {
  const needed = farmsToRun().filter((farm) => farm.expansion === expansion.name);
  const { done, total } = countRuns(state.characters, needed);
  const ownedCount = FARMS.filter((farm) => farm.expansion === expansion.name && isCollected(farm.id)).length;
  const totalInExpansion = FARMS.filter((farm) => farm.expansion === expansion.name).length;

  // Group the visible farms by location, keeping the order they appear in data.js.
  const byLocation = new Map();
  for (const farm of farms) {
    if (!byLocation.has(farm.location)) byLocation.set(farm.location, []);
    byLocation.get(farm.location).push(farm);
  }

  // While searching/filtering, always show matches even if the section was collapsed.
  const open = filtersActive() || !state.collapsed[expansion.name];

  const details = h(
    "details",
    { class: "expansion", style: "--accent:" + expansion.accent, open: open },
    h(
      "summary",
      { "data-fk": "sum:" + expansion.name },
      h("span", { class: "exp-name" }, expansion.name),
      h("span", { class: "exp-meta" }, ownedCount + "/" + totalInExpansion + " collected"),
      characterCount() > 0 && needed.length > 0
        ? h("span", { class: "exp-progress" }, done + " / " + total, progressBar(done, total, expansion.name + " weekly progress"))
        : null
    ),
    h("div", { class: "exp-body" }, [...byLocation].map(([location, locationFarms]) => renderLocationGroup(location, locationFarms)))
  );

  details.addEventListener("toggle", () => {
    if (filtersActive()) return;
    if (details.open === !state.collapsed[expansion.name]) return; // nothing changed
    state.collapsed[expansion.name] = !details.open;
    saveState();
  });

  return details;
}

function renderFarmList() {
  const list = $("#farmList");
  const visible = getVisibleFarms();

  $("#resultCount").textContent = "Showing " + visible.length + " of " + FARMS.length + " mounts";
  $("#clearFilters").hidden = !filtersActive();

  if (visible.length === 0) {
    list.replaceChildren(
      h(
        "p",
        { class: "panel empty-panel" },
        "No mounts match. Try a different search, or tick \"Show mounts I've already collected\"."
      )
    );
    return;
  }

  list.replaceChildren(
    ...EXPANSIONS.map((expansion) => {
      const farms = visible.filter((farm) => farm.expansion === expansion.name);
      return farms.length > 0 ? renderExpansion(expansion, farms) : null;
    }).filter(Boolean)
  );
}

/* ---- Stats tab ---- */

function statCard(label, value, hint) {
  return h("div", { class: "stat-card" }, h("dt", null, label), h("dd", null, h("strong", null, String(value)), hint ? h("small", null, hint) : null));
}

function renderStats() {
  const body = $("#statsBody");
  const farms = farmsToRun();
  const { done, total } = countRuns(state.characters, farms);
  const collectedCount = FARMS.length - farms.length;

  body.replaceChildren(
    h(
      "dl",
      { class: "stat-grid" },
      statCard("Characters", characterCount()),
      statCard("Mounts collected", collectedCount + " / " + FARMS.length, percent(collectedCount, FARMS.length) + "% of the list"),
      statCard("Runs done this week", done),
      statCard("Runs left this week", total - done),
      statCard("Week complete", percent(done, total) + "%", "resets in " + formatCountdown(getNextReset(Date.now(), state.region) - Date.now()))
    ),

    h(
      "div",
      { class: "two-col" },
      h(
        "section",
        { class: "panel" },
        h("h2", null, "Collection by expansion"),
        h(
          "ul",
          { class: "stat-list" },
          EXPANSIONS.map((expansion) => {
            const all = FARMS.filter((farm) => farm.expansion === expansion.name);
            const owned = all.filter((farm) => isCollected(farm.id)).length;
            return h(
              "li",
              { style: "--accent:" + expansion.accent },
              h("span", { class: "stat-label" }, expansion.name),
              h("span", { class: "stat-value" }, owned + " / " + all.length),
              progressBar(owned, all.length, expansion.name + " collection")
            );
          })
        )
      ),
      h(
        "section",
        { class: "panel" },
        h("h2", null, "Characters this week"),
        characterCount() === 0
          ? h("p", { class: "muted" }, "Add a character on the Mount Database tab.")
          : h(
              "ul",
              { class: "stat-list" },
              state.characters.map((character) => {
                const counts = countRuns([character], farms);
                return h(
                  "li",
                  { style: classColorStyle(character.className) },
                  h("span", { class: "stat-label" }, classIcon(character.className) + " " + character.name),
                  h("span", { class: "stat-value" }, counts.done + " / " + counts.total),
                  progressBar(counts.done, counts.total, character.name + " weekly progress")
                );
              })
            )
      )
    )
  );
}

/* ---- Render everything, without losing keyboard focus ---- */

function renderAll() {
  // The page rebuilds its lists on every change. Remember which control had focus
  // (each has a data-fk "focus key") and give it focus again afterwards.
  const active = document.activeElement;
  const focusKey = active && active.dataset ? active.dataset.fk : null;

  // If the focused control is about to disappear (a collected mount, a removed
  // character), plan to focus the same kind of control on the neighbouring item.
  let fallbackKey = null;
  const wasInList = Boolean(focusKey && active.closest("#farmList"));
  const wasInRoster = Boolean(focusKey && active.closest("#roster"));
  if (focusKey) {
    const item = active.closest("li");
    const neighbour = item && (item.nextElementSibling || item.previousElementSibling);
    const control = neighbour && neighbour.querySelector('[data-fk^="' + focusKey.split(":")[0] + ':"]');
    if (control) fallbackKey = control.dataset.fk;
  }

  renderResetBanner();
  renderRoster();
  renderOverall();
  renderFarmList();
  renderStats();

  if (focusKey) {
    const find = (key) => document.querySelector('[data-fk="' + CSS.escape(key) + '"]');
    const target = find(focusKey) || (fallbackKey && find(fallbackKey));
    if (target) target.focus();
    else if (wasInList) $("#farmList").focus();
    else if (wasInRoster) $("#charName").focus();
  }
}

/* ==========================================================================
   6. ACTIONS
   ========================================================================== */

/* ---- Tabs ---- */

const TABS = [
  { id: "tracker", button: $("#trackerTab"), panel: $("#trackerPanel") },
  { id: "stats", button: $("#statsTab"), panel: $("#statsPanel") }
];

function showTab(id, moveFocus) {
  for (const tab of TABS) {
    const active = tab.id === id;
    tab.button.setAttribute("aria-selected", String(active));
    tab.button.tabIndex = active ? 0 : -1;
    tab.panel.hidden = !active;
    if (active && moveFocus) tab.button.focus();
  }

  if (state.tab !== id) {
    state.tab = id;
    saveState();
  }
}

$(".tabs").addEventListener("keydown", (event) => {
  const index = TABS.findIndex((tab) => tab.button === document.activeElement);
  if (index === -1) return;

  let next = null;
  if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
  if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = TABS.length - 1;

  if (next !== null) {
    event.preventDefault();
    showTab(TABS[next].id, true);
  }
});

for (const tab of TABS) {
  tab.button.addEventListener("click", () => showTab(tab.id, false));
}

/* ---- Characters ---- */

function addCharacter(event) {
  event.preventDefault();

  const input = $("#charName");
  const error = $("#addError");
  const name = input.value.trim();

  error.textContent = "";

  if (name === "") {
    error.textContent = "Type a character name first.";
    input.focus();
    return;
  }
  if (characterCount() >= MAX_CHARACTERS) {
    error.textContent = "That's the maximum of " + MAX_CHARACTERS + " characters.";
    return;
  }
  if (state.characters.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
    error.textContent = name + " is already in your list.";
    input.focus();
    return;
  }

  state.characters.push({ id: newId(), name: name, className: $("#charClass").value });
  saveState();
  input.value = "";
  input.focus();
  renderAll();
}

function removeCharacter(characterId) {
  const character = state.characters.find((c) => c.id === characterId);
  if (!character || !confirm("Remove " + character.name + " and their checkmarks?")) return;

  state.characters = state.characters.filter((c) => c.id !== characterId);
  delete state.completed[characterId];
  saveState();
  renderAll();
}

/* ---- Runs and collection ---- */

function setDone(characterId, farmId, checked) {
  if (checked) {
    state.completed[characterId] = state.completed[characterId] || {};
    state.completed[characterId][farmId] = true;
  } else if (state.completed[characterId]) {
    delete state.completed[characterId][farmId];
    if (Object.keys(state.completed[characterId]).length === 0) delete state.completed[characterId];
  }

  saveState();
  renderAll();
}

function toggleCollected(farmId) {
  if (isCollected(farmId)) delete state.collected[farmId];
  else state.collected[farmId] = true;

  saveState();
  renderAll();
}

/* ---- Sample data (for visitors who just want to look around) ---- */

function loadSampleData(quiet) {
  const sample = [
    ["Wonderful", "Mage"],
    ["Ironhide", "Warrior"],
    ["Moonwhisper", "Druid"],
    ["Sunhealer", "Paladin"]
  ];

  state.characters = sample.map(([name, className]) => ({ id: newId(), name: name, className: className }));
  state.completed = {};
  state.collected = { "azure-drake": true, "onyxian-drake": true, "invincible": true, "mimirons-head": true };

  // Tick a spread of weekly runs so the progress bars have something to show.
  state.characters.forEach((character, characterIndex) => {
    FARMS.forEach((farm, farmIndex) => {
      if (farm.lockout === "Weekly" && (characterIndex * 7 + farmIndex * 3) % 5 < 2 && !isCollected(farm.id)) {
        state.completed[character.id] = state.completed[character.id] || {};
        state.completed[character.id][farm.id] = true;
      }
    });
  });

  saveState();
  renderAll();
  if (quiet !== true) showToast("Sample data loaded. Use \"Delete all data\" under Backup when you're done.");
}

/* ---- Filters ---- */

function clearFilters() {
  $("#searchInput").value = "";
  $("#expansionFilter").value = "All";
  $("#typeFilter").value = "All";
  renderAll();
  $("#searchInput").focus();
}

/* ---- Backup, restore, reset ---- */

function exportText() {
  return JSON.stringify(Object.assign({ app: "wow-mount-tracker", version: 2 }, state), null, 2);
}

async function exportSave() {
  const text = exportText();
  $("#saveBox").value = text;

  try {
    await navigator.clipboard.writeText(text);
    showToast("Save copied to the clipboard.");
  } catch (error) {
    $("#saveBox").select();
    showToast("Save data is in the box. Copy it from there.");
  }
}

function downloadSave() {
  const blob = new Blob([exportText()], { type: "application/json" });
  const link = h("a", { href: URL.createObjectURL(blob), download: "wow-mount-tracker-" + new Date().toISOString().slice(0, 10) + ".json" });
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function importSave() {
  let parsed;
  try {
    parsed = JSON.parse($("#saveBox").value);
  } catch (error) {
    showToast("That doesn't look like save data. Paste an export into the box first.");
    return;
  }

  const isNew = parsed && Array.isArray(parsed.characters);
  const isOld = parsed && Array.isArray(parsed.presetCharacters);
  if (!isNew && !isOld) {
    showToast("That doesn't look like save data from this tracker.");
    return;
  }

  const imported = normalizeState(isNew ? parsed : migrateLegacy(parsed), Date.now());
  const message =
    "Replace your current data with this save (" +
    plural(imported.characters.length, "character") + ", " +
    plural(Object.keys(imported.collected).length, "collected mount") + ")?";
  if (!confirm(message)) return;

  state = imported;
  applyWeeklyReset(Date.now()); // an old save's checkmarks may be from a previous week
  saveState();
  showTab(state.tab, false);
  renderAll();
  showToast("Save imported.");
}

function clearWeek() {
  if (Object.keys(state.completed).length === 0) {
    showToast("There are no checkmarks to clear.");
    return;
  }
  if (!confirm("Clear all of this week's checkmarks? Characters and collected mounts are kept.")) return;

  state.completed = {};
  saveState();
  renderAll();
}

function clearAll() {
  if (!confirm("Delete ALL data (characters, checkmarks and collected mounts)? This cannot be undone.")) return;

  state = Object.assign(defaultState(Date.now()), { region: state.region, tab: state.tab });
  saveState();
  $("#saveBox").value = "";
  renderAll();
  showToast("All data deleted.");
}

/* ---- Reset timer ---- */

function checkReset() {
  const cleared = applyWeeklyReset(Date.now());

  if (cleared) {
    renderAll();
    showToast("A new weekly reset has passed, so your checkmarks were cleared.");
  } else {
    renderResetBanner();
    renderStats();
  }
}

function changeRegion(region) {
  state.region = region;
  // Switching region only changes the schedule. It must not wipe your progress.
  state.lastReset = getLastReset(Date.now(), region);
  saveState();
  renderAll();
}

/* ==========================================================================
   7. START-UP
   ========================================================================== */

function fillSelect(select, options) {
  select.replaceChildren(...options.map(([value, label]) => h("option", { value: value }, label)));
}

fillSelect($("#charClass"), Object.keys(CLASSES).map((name) => [name, name]));
fillSelect($("#expansionFilter"), [["All", "All expansions"], ...EXPANSIONS.map((e) => [e.name, e.name])]);
fillSelect($("#typeFilter"), [["All", "All sources"], ...SOURCE_TYPES.map((t) => [t, t])]);

$("#addForm").addEventListener("submit", addCharacter);
$("#filterForm").addEventListener("submit", (event) => event.preventDefault());
$("#searchInput").addEventListener("input", renderAll);
$("#searchInput").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && event.target.value !== "") {
    event.target.value = "";
    renderAll();
  }
});
$("#expansionFilter").addEventListener("change", renderAll);
$("#typeFilter").addEventListener("change", renderAll);
$("#showCollected").addEventListener("change", renderAll);
$("#clearFilters").addEventListener("click", clearFilters);

for (const radio of document.querySelectorAll('input[name="region"]')) {
  radio.addEventListener("change", () => changeRegion(radio.value));
}

$("#exportBtn").addEventListener("click", exportSave);
$("#downloadBtn").addEventListener("click", downloadSave);
$("#importBtn").addEventListener("click", importSave);
$("#resetWeekBtn").addEventListener("click", clearWeek);
$("#clearAllBtn").addEventListener("click", clearAll);

// "/" jumps to the search box, like on many sites (but not while you're typing somewhere).
document.addEventListener("keydown", (event) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
  if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    showTab("tracker", false);
    $("#searchInput").focus();
  }
});

// Another browser tab changed the save: pick it up.
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  state = loadState(Date.now());
  showTab(state.tab, false);
  renderAll();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkReset();
});
setInterval(checkReset, 30 * 1000);

const clearedOnLoad = applyWeeklyReset(Date.now());

// Visiting index.html?demo fills an empty tracker with sample data (used for screenshots).
if (new URLSearchParams(location.search).has("demo") && characterCount() === 0) loadSampleData(true);

saveState(); // also converts an old-format save the first time
showTab(location.hash === "#stats" ? "stats" : state.tab, false); // #stats links straight to the stats tab
renderAll();

if (clearedOnLoad) {
  showToast("A new weekly reset has passed since your last visit, so your checkmarks were cleared.");
}
