# Tabi21 — Read & Speak Travel Japanese in 21 Days

A mobile-first, offline-capable Progressive Web App (PWA) designed to take absolute beginners to functional traveler level in 3 weeks.

- **Live Website:** [https://davidtwmak-maker.github.io/japan-in-21-days/](https://davidtwmak-maker.github.io/japan-in-21-days/)
- **Repository:** [https://github.com/davidtwmak-maker/japan-in-21-days](https://github.com/davidtwmak-maker/japan-in-21-days)

## Features

- **21-Day Guided Study Plan**: Daily 30–45 minute checklists across Week 1 (Hiragana, Katakana & polite core), Week 2 (Survival patterns, numbers & 54 sign kanji), and Week 3 (Real-life roleplays & no-romaji challenge), plus optional trip departure countdown.
- **Hiragana & Katakana Lab**: Full 46-character gojūon charts + 50 dakuten/handakuten, memory hooks, native Web Speech pronunciation (`1.0×` & `0.75×`), Multiple Choice / Type Romaji / Listening quizzes, weakest-first priority mode, and a 36-word real menu & station drill.
- **Survival Phrasebook & 4-Pattern Builder**: Interactive frames (`X をください`, `X はどこですか`, `X はいくらですか`, `X はありますか`), 86 essential travel phrases across 6 categories, instant search, favorites, and a high-contrast **"Show Local"** full-screen card.
- **54 Survival Kanji**: Stations, exits, food menus, doors (`押`/`引`), money (`無料`/`円`), and urgent signs (`病院`/`薬`) with a Sign-Spotting Quiz.
- **5 Interactive Roleplay Scenarios**: Ramen Shop, Konbini Checkout, Train Station, Hotel Check-in, and Café & Takeout with audio prompts and optional microphone pronunciation check.
- **Offline Ready (PWA)**: Caches all core assets via `sw.js` and saves progress locally in `localStorage` (with JSON export/import).

## Use On-the-Go (Add to Home Screen)

1. Open **[https://davidtwmak-maker.github.io/japan-in-21-days/](https://davidtwmak-maker.github.io/japan-in-21-days/)** on your phone while connected to Wi-Fi.
2. **iPhone / iPad (Safari):** Tap **Share** → **Add to Home Screen**.
3. **Android (Chrome):** Tap **⋮ Menu** → **Install App** (or **Add to Home Screen**).

Once opened, all characters, phrases, kanji, and roleplays remain accessible offline on trains, underground stations, or Airplane Mode.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
