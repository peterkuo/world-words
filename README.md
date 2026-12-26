# World Words (`world-words`)

**Live site:** https://peterkuo.github.io/world-words/  
**Public directory:** https://peterkuo.github.io/webApps/  
**Status:** `v003 · Beta`

A quiet, minimal paper-card web app featuring **1,159 attested words** from languages around the world — untranslatable moods and everyday philosophy, East Asian 24 solar terms & 72 micro-seasons, rain/snow/wind lore, architectural & craft vocabulary, colors, time, and quiet hospitality.

One card at a time. Generous whitespace. Zero accounts, zero uploads, zero external runtime CDNs.

## Features

- **Minimal paper card:** 4-digit monospace card counter (`0001 / 1159`), origin language tag, subtle mood label, featured term with native script & readable pronunciation, 1–2 restrained sentences of meaning, and concise etymology.
- **One-hand bottom action dock:**
  - **Draw next** — full-deck Fisher-Yates shuffle without repeats until all 1,159 cards are seen, with a gentle optional paper-turn sound.
  - **Explore on Google ↗** — opens a curated search query for the current word in a new tab.
  - **Share this word** — locks the card with a `#word-id` URL hash so anyone opening the link lands directly on the same card.
- **Local bookmarks inside `?`:** Bookmark favorites from the card corner and revisit, jump back to, or remove them (with Undo) inside the Help dialog. Saved strictly on your device.
- **Preferences inside `?`:** Toggle the subtle paper flip sound and switch between single-language gloss and bilingual `EN + 繁中` display.
- **Languages:** Full curated word glosses in Traditional Chinese (`zh-TW`) and English (`en`), with interface controls, Help, sharing, and install guidance localized in **18 languages** (including RTL Arabic).
- **Offline & portable:** Service Worker caching with separate browser/installed update modes, plus a single-file portable `offline.html` download (`Ctrl+S` / `⌘S`).

## Keyboard Shortcuts

- `Space` / `→` / `N` — Draw next card
- `←` — Previous card
- `B` — Toggle bookmark
- `S` — Share current card
- `?` — Open / close Help & Bookmarks
- `Esc` — Close Help dialog
- `Ctrl+S` / `⌘+S` — Download offline single-file HTML

## Add to Home Screen

- **iPhone / iPad (Safari):** Open the site, tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Open the site, tap **⋮** → **Install** or **Add to Home screen**, and follow the prompts.

Installed apps update only when you open `?` and choose **Check for updates and install**. The standalone `offline.html` file never updates itself, even when online.

## Privacy

- All bookmarks, shuffle position, language choice, and preferences stay strictly in your browser's local storage.
- No login, no backend, no tracking of which words you read or save, and no external runtime fonts/scripts/CDNs.
- The live GitHub Pages site counts anonymous online page views via [GoatCounter](https://www.goatcounter.com/help/privacy) at the fixed path `/world-words/` (excluding URL parameters, `#id` fragments, offline files, and local previews).

## Development & Verification

```bash
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Using the sibling `webapp-kit`:

```bash
node ../webapp-kit/tools/stability-lint.mjs world-words
node ../webapp-kit/tools/stability-smoke.mjs world-words
```

## License & Author

Licensed under the [MIT License](LICENSE).  
Created by **TaiOne** — TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.
