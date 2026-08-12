# Challenge Trackers

An interactive 14-day challenge tracker. One React codebase renders any product
from a single JSON file — adding a new niche means adding a JSON file, not
rewriting code.

## Products

- **The Desk Reset** — for office/remote workers undoing what a chair does to hips, posture, and afternoon energy.
- **The 20-Minute Parent Reset** — for parents of young kids, built around nap windows and interruptions.
- **First Steps** — for true beginners intimidated by gyms; alternates movement days with gym-literacy days.

## Stack

- React + Vite
- Tailwind CSS
- Client-side only — progress persists via `window.storage` when available, falling back to `localStorage` for a standalone deploy

## Structure

```
/data                 one JSON file per product
/src
  /components          DayCard, ProgressHeader, ExtraTracker, CompletionScreen, ProductPicker, ChallengeView
  /lib/storage.js       get/set/delete progress, namespaced per product
  App.jsx
```

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build
```
