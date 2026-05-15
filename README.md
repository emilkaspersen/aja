# Traker

Mobile-first PWA workout tracker for an 8-week transformation program.
Built to feel like a native fitness app when installed on iOS or Android.

**Repo:** [github.com/emilkaspersen/traker](https://github.com/emilkaspersen/traker)  
**Live:** [your-app.vercel.app](https://your-app.vercel.app)

---

## Features

- **3× per week** – Push / Pull / Legs rotation over 8 weeks
- **4 progressive phases** – Foundation → Hypertrophy → Progressive Overload → Peak
- **Set logging** – weight + reps per set with `[−]` / `[+]` touch controls
- **Auto rest timer** – countdown starts when a set is marked complete, dismissible
- **Weight prefill** – previous session's weights loaded automatically
- **Deload week** – week 8 auto-reduces volume by 40%
- **History** – full workout log with expandable set details and volume totals
- **Program view** – browse all exercises by day and phase, includes progressive overload guide
- **Elbow-friendly** – no overhead tricep work, neutral grips, hammer curls, face pulls
- **Offline-capable** – service worker caches the app shell
- **Installable** – PWA manifest for Add to Home Screen on iOS/Android

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| State | Zustand 4 with `persist` middleware |
| Storage | `localStorage` (Supabase-ready abstraction) |
| Icons | lucide-react |
| Deploy | Vercel |

---

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser, or on a phone on the same Wi-Fi network using your machine's local IP.

---

## Project structure

```
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout, PWA meta tags
│   ├── page.tsx                # Dashboard / home
│   ├── history/page.tsx
│   ├── program/page.tsx
│   └── workout/[sessionId]/    # Active workout screen
├── components/
│   ├── dashboard/              # WeekProgress, NextWorkoutCard, RecentWorkouts
│   ├── workout/                # WorkoutScreen, ExerciseCard, SetRow, RestTimer
│   ├── history/                # HistoryView, LogCard
│   ├── program/                # ProgramView
│   ├── layout/                 # BottomNav
│   └── providers/              # StoreProvider (hydration), ServiceWorkerInit
├── lib/
│   ├── program/
│   │   ├── exercises.ts        # Full 8-week program data
│   │   └── schedule.ts         # Session → type/week/phase logic
│   ├── store/workoutStore.ts   # Zustand store with localStorage persistence
│   └── utils/                  # cn(), format helpers
├── types/index.ts              # Shared TypeScript interfaces
└── public/
    ├── manifest.json           # PWA manifest
    └── sw.js                   # Service worker
```

---

## Deployment

The app deploys to Vercel with zero configuration — the framework is auto-detected.

```bash
# One-time setup
npm i -g vercel
vercel link          # connects to your Vercel project

# Deploy
vercel --prod
```

Or connect the GitHub repository in the Vercel dashboard for automatic deploys on every push to `main`.

---

## Swapping localStorage for Supabase

The `StorageAdapter` interface in [`types/index.ts`](types/index.ts) and the `createJSONStorage` call in [`lib/store/workoutStore.ts`](lib/store/workoutStore.ts) are the only two touch points. Replace the `localStorage` body with a Supabase adapter and the rest of the app is unchanged.

---

## 8-week program at a glance

| Phase | Weeks | Reps | Rest |
|---|---|---|---|
| Foundation | 1–2 | 12–15 | 90 s |
| Hypertrophy | 3–4 | 10–12 | 90 s |
| Progressive Overload | 5–6 | 8–10 | 2 min |
| Peak | 7–8 | 6–8 | 2.5 min |

Week 8 is a deload: volume reduced ~40%, same weights, focus on technique.
