# Social Post Dashboard — Redux Toolkit

A small React app that manages **posts**, **platforms**, and **drafts** in a
centralized, normalized Redux store. Built to cover two lab experiments:

- **Experiment 1.2.1** — centralized state management with Redux Toolkit
  (store setup, slices, normalized state, async thunks).
- **Experiment 1.2.2** — performance optimization with memoized selectors
  (`createSelector`), derived state, and reduced re-renders (`React.memo`,
  `useMemo`).

## Tech stack

- React 19 + Vite
- Redux Toolkit (`configureStore`, `createSlice`, `createEntityAdapter`, `createAsyncThunk`)
- React-Redux (hooks API)
- Reselect (`createSelector`, bundled inside Redux Toolkit)

## Where each concept lives

| Concept | File |
|---|---|
| Store setup | `src/app/store.js` |
| Normalized posts slice + async thunks | `src/features/posts/postsSlice.js` |
| Normalized platforms slice + async thunk | `src/features/platforms/platformsSlice.js` |
| Drafts slice (local-only normalized state) | `src/features/drafts/draftsSlice.js` |
| Mock API (simulated network delay) | `src/api/mockApi.js` |
| Memoized / derived selectors | `src/features/posts/postsSelectors.js` |
| `React.memo` + `useMemo` usage | `src/components/PostItem.jsx`, `src/components/PostList.jsx`, `src/components/SummaryStats.jsx` |

### State normalization

`posts`, `platforms`, and `drafts` all use `createEntityAdapter`, so each
slice's state looks like:

```js
{ ids: ['post-1', 'post-2'], entities: { 'post-1': {...}, 'post-2': {...} } }
```

instead of a flat array. This gives O(1) lookups/updates by id and avoids
duplicating post data across the tree.

### Async data flow

`fetchPosts` and `fetchPlatforms` are `createAsyncThunk`s that call a mock API
(`src/api/mockApi.js`) with a simulated network delay. Each slice tracks a
`status` (`idle | loading | succeeded | failed`) so the UI can show a loading
state. Swap the functions in `mockApi.js` for real `fetch()` calls to point
this at a real backend later — no other code needs to change.

### Memoized selectors

`src/features/posts/postsSelectors.js` uses `createSelector` to compute
derived data (posts grouped by platform, per-platform stats, dashboard
totals) that is cached and only recomputed when the underlying posts or
platforms actually change — not on every store update.

## Getting started locally

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
npm run lint       # lint the project
```

## Full procedure: push to GitHub and deploy to Vercel

### 1. Push the project to GitHub

```bash
cd social-dashboard
git init
git add .
git commit -m "Experiment 1.2: Redux Toolkit state management + memoized selectors"
```

Create a new empty repository on GitHub (no README/license, since you already
have one), then:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy to Vercel

**Option A — Vercel dashboard (no CLI needed)**

1. Go to https://vercel.com and sign in with your GitHub account.
2. Click **Add New… → Project**.
3. Select the GitHub repository you just pushed.
4. Vercel auto-detects Vite. Confirm these settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. After ~1 minute you'll get a live URL like
   `https://your-repo.vercel.app`.

**Option B — Vercel CLI**

```bash
npm i -g vercel
cd social-dashboard
vercel login
vercel        # first deploy, follow the prompts
vercel --prod # promote to production URL
```

### 3. Submit

Submit both links in your class portal:
- GitHub repo: `https://github.com/<your-username>/<your-repo>`
- Live Vercel URL: `https://<your-project>.vercel.app`

## Notes for the lab report

- Screenshot the dashboard, the Redux DevTools state tree (install the
  [Redux DevTools browser extension](https://github.com/reduxjs/redux-devtools)
  — it works automatically with `configureStore`), and the network tab
  showing the simulated async calls.
- `configureStore` already wires up Redux DevTools and the thunk middleware,
  which is the "reduced boilerplate" Redux Toolkit is designed to provide.
