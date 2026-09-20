# WoW Weekly Mount Tracker

A weekly checklist for **World of Warcraft mount hunters**. Add your characters, tick off the raids, dungeons and world bosses you've cleared this week, and let the page clear your checkmarks automatically when the weekly lockout resets.

**[Open the live site](https://patreekare.github.io/WoWTracker/)** · [Try it with sample data](https://patreekare.github.io/WoWTracker/?demo)

![The Mount Database tab showing characters, a weekly reset countdown, filters and mount cards](docs/screenshot.png)

## Why it exists

Farming the same rare mounts across a handful of alts is easy to lose track of: *did my Druid already do Firelands this week?* This tracker answers that at a glance, for every character, and it works on a phone while you're waiting in a queue.

## Features

- **50 mounts** from Classic to Shadowlands, grouped by expansion and by raid / dungeon / boss.
- **Multiple characters**, each with a class icon and class colour.
- **Weekly progress everywhere**: overall, per character, per expansion and per raid (for example "Firelands 3 / 8").
- **Automatic weekly reset** with a live countdown, a US / EU region switch and a plain-English explanation on the page (see below).
- **Search and filters**: type several words ("heroic dungeon", "firelands weekly"), or filter by expansion and source. Apostrophes are ignored, so `ahnqiraj` finds *Ahn'Qiraj*.
- **Collected mounts**: mark a mount as collected and it drops out of your weekly to-do totals.
- **Account Stats tab**: collection progress by expansion and this week's progress per character.
- **Wowhead link** on every mount.
- **Backup and restore**: copy or download your data as JSON, and import it on another device.
- **Saves instantly**: everything is stored in your browser (`localStorage`); there is no account and no server.
- **Responsive and accessible**: phone-friendly cards instead of a wide table, labelled form fields, ARIA tabs, visible focus outlines, keyboard support and a reduced-motion setting.

## How to use it

1. Type a character name, pick a class and press **Add character** (or **Load sample data** to look around first).
2. Find a mount, then tick a character's chip when they've done that run this week.
3. Already own a mount? Press **Collected** on its card. It's removed from the weekly totals.
4. Use **Account Stats** for the big picture.

**Keyboard**: press `/` to jump to the search box, `Esc` to clear it, and use the arrow keys to move between the two tabs.

## How the weekly reset works

Raid, dungeon and world-boss lockouts refresh once a week:

| Region | Reset time |
| --- | --- |
| US | Tuesday, about 15:00 UTC |
| EU | Wednesday, about 04:00 UTC |

The page stores the time of the last reset it has seen. Every time it opens, comes back into view, or every 30 seconds while open, it works out the most recent reset moment. If that is newer than the one it stored, the weekly checkmarks are cleared. Your characters and collected mounts are kept. Switching region only changes the schedule; it never wipes your progress.

The times are approximate (daylight-saving changes can move the real reset by an hour), so trust the in-game timer if it matters.

## Run it locally

There is no build step. Download or clone the repo and open `index.html` in a browser.

```bash
git clone https://github.com/patreekaRe/WoWTracker.git
cd WoWTracker
# open index.html, or serve the folder with any static server
```

## Project structure

| File | What it does |
| --- | --- |
| `index.html` | The page skeleton: headings, labelled form fields and empty containers |
| `styles.css` | The "dark stone and gold" theme, layout and responsive rules |
| `data.js` | The mount list, expansions and class colours (edit this to add mounts) |
| `script.js` | State, the weekly reset, saving, rendering and event handling |

### How it works

- All user data lives in **one `state` object** that is saved as JSON under a single `localStorage` key. Every change updates `state`, saves it, then re-renders the page from it.
- Data is **validated on the way in** (page load and import), so corrupted or hand-edited saves can't break the page. Saves from the first version of this project are migrated automatically.
- The interface is built with `document.createElement` and `append` (through a tiny `h()` helper) instead of HTML strings, so a character name like `<b>x</b>` is shown as text and never run as markup.
- After every re-render, keyboard focus is put back where it was.

## Tech

Plain HTML, CSS and JavaScript. No frameworks, no build tools, no dependencies, no external requests (system fonts only). The look is drawn entirely with CSS and emoji.

## Screenshots

| Account Stats | On a phone |
| --- | --- |
| ![Account Stats tab](docs/screenshot-stats.png) | ![Mobile layout](docs/screenshot-mobile.png) |

## Ideas for later

- Per-mount notes (for example which boss to kill).
- More mounts (Dragonflight, The War Within) in `data.js`.
- A light theme.

## Disclaimer

This is a fan-made project and is not affiliated with or endorsed by Blizzard Entertainment. *World of Warcraft* is a trademark of Blizzard Entertainment. No Blizzard art is used. Drop rates and links are community information and can change, so check [Wowhead](https://www.wowhead.com) for current details.
