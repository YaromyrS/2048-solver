# 2048 AI Solver

**Try it: https://2048-solver-ai.vercel.app**

A free AI move advisor for the 2048 game you're already playing, on your phone or
another site. Enter your board once and it tells you the best swipe. Make that
swipe in your game, tap in the one new tile that appeared, and it suggests the
next move. That's one tap per move, not re-entering the whole board every time.

![The solver suggesting "swipe right" on a mid-game board, with the board before and after the move](docs/screenshot.png)

## How it works

- **Expectimax search.** For each possible swipe, AI looks several moves
  ahead and averages over where the next tile can spawn (a 2 with 90% chance, a
  4 with 10%).
- **nneonneo's heuristic.** Positions are scored with a TypeScript port of the
  evaluation from [nneonneo/2048-ai](https://github.com/nneonneo/2048-ai). It
  rewards rows and columns in descending order, empty cells and available
  merges, and penalises boards holding many large unmerged tiles.
- **Always quick.** Search depth adapts to how crowded the board is, very
  unlikely branches are skipped, and a node budget caps the work. The search
  runs in a Web Worker, so the page stays responsive.
- **Runs in your browser.** There's no server, no account and no ads. Your
  board never leaves your device. The site counts page views with Vercel Web
  Analytics, which doesn't use cookies.

By default AI plays to 1024 and avoids making 2048, because many versions
end the game when a 2048 appears. You can raise or remove that limit under
**Advanced settings**.

## Languages

The site is published in 40 languages: English at
[`/`](https://2048-solver-ai.vercel.app) and every other language at its own
path, `/es`, `/fr`, … `/zh-hant`. Arabic, Hebrew, Persian and Urdu pages are
laid out right to left, with the game board itself kept left to right. Each
language is a static page with its own title and description, and every page
lists all the others through `hreflang` links and the sitemap, so search
engines show each searcher the version in their language. The language
switcher at the bottom of the page opens a grid of all languages with a filter
box that also matches language names in English and in the page's language.

To add a language, add an entry to `LOCALES` in `lib/i18n/locales.ts` and a
messages file next to `lib/i18n/messages/en.ts`, then register it in
`lib/i18n/messages/index.ts`. `npm test` checks that every language has the
same keys and `{placeholders}` as English, and that help text names buttons
exactly as they are labelled.

## Development

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # vitest unit tests (game rules + solver)
npm run typecheck
npm run build
```

Next.js 16, React 19 and TypeScript, with no backend.

## Deployment

Vercel's GitHub integration deploys every push to `main` to production and
every other branch to a preview URL. `vercel.json` runs the test suite before
`next build`, so a failing test fails the deploy and production stays on the
last good build. Day-to-day work happens on `dev` and reaches `main` through
pull requests.

## Search engines

Two files in `public/` prove ownership of the site, so don't delete or rename
them:

- `google5b6bb9bd1ccb2c91.html` verifies the site in Google Search Console.
- `cf8f6ad0743e566de2373f8686f74d2e.txt` is the [IndexNow](https://www.indexnow.org)
  key. With it, Bing, Yandex and other IndexNow engines can be told about a
  changed page straight away instead of waiting for a crawl:

  ```bash
  curl "https://api.indexnow.org/indexnow?url=https://2048-solver-ai.vercel.app/&key=cf8f6ad0743e566de2373f8686f74d2e"
  ```

## Found a bug?

[Open a bug report](https://github.com/YaromyrS/2048-solver/issues/new?template=bug_report.yml).
If AI suggested a bad move, include the board so it can be reproduced.

## Credits

The evaluation heuristic and its weights come from
[nneonneo/2048-ai](https://github.com/nneonneo/2048-ai) (MIT; its notice is in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

## License

[MIT](LICENSE).
