# NeuroThink frontend

React and TypeScript, built with React Router and Vite.

```
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run build` | Typecheck and build |
| `npm run lint` | Lint |
| `npm test` | Unit tests |
| `npx playwright install chromium` | One-time browser download for browser tests |
| `npm run test:e2e` | Browser tests, desktop and mobile |

- `src/root.tsx`: page shell
- `src/routes.ts`: routes
- `src/features/`: auth, home, lobby and game
- `src/features/game/domain/`: rules, clock and results, with no React
- `src/features/game/gateway/`: the `GameSession` contract and the local placeholder bot

Login is mocked and stays in the browser.

To change:

- Logo: replace `public/logo.png` and `public/favicon.png`
- Contact details: `src/shared/config/contactDetails.ts`
- Colours: `src/shared/theme/theme.css`
