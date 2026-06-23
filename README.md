# DreamTales AI ✨

A production-ready **React Native (Expo)** app that generates magical,
personalized bedtime stories for children. Built with Expo Router, TypeScript,
Firebase Firestore, Zustand, NativeWind, Expo Speech, and AsyncStorage.

## Features

- **Create** — enter the child's name, age, language (English / Urdu) and a
  story category (Adventure, Animals, Islamic, Fantasy, Space), then generate.
- **Story** — read the generated story, **Listen** with text-to-speech,
  **Save** to Firestore, and **Share** with friends and family.
- **Saved Stories** — browse saved stories from Firestore, **search**, and
  **delete**. Works offline via an AsyncStorage cache.
- **Settings** — **dark mode** toggle and default **language** preference,
  persisted across restarts.

## Tech Stack

| Concern            | Choice                                   |
| ------------------ | ---------------------------------------- |
| Navigation         | Expo Router (file-based, typed routes)   |
| Language           | TypeScript (strict)                      |
| State              | Zustand (+ persisted settings)           |
| Styling            | NativeWind (Tailwind for RN)             |
| Database           | Firebase Firestore                       |
| Narration          | Expo Speech                              |
| Caching / offline  | AsyncStorage                             |

## Project Structure

```
DreamTales AI/
├── app/                          # Expo Router routes
│   ├── _layout.tsx               # Root stack + theme + global.css
│   ├── story.tsx                 # Story screen (pushed)
│   └── (tabs)/
│       ├── _layout.tsx           # Bottom tabs
│       ├── index.tsx             # Home / Create
│       ├── saved.tsx             # Saved Stories
│       └── settings.tsx          # Settings
├── src/
│   ├── components/               # Reusable UI (Button, Card, Input, …)
│   ├── constants/                # Options, collection names, storage keys
│   ├── hooks/                    # useAppTheme
│   ├── services/                 # firebase, storyService, storyGenerator,
│   │                             #   userService, speech
│   ├── store/                    # Zustand stores
│   ├── theme/                    # Color tokens
│   ├── types/                    # TypeScript interfaces
│   └── utils/                    # AsyncStorage helpers
├── global.css                    # Tailwind entrypoint
├── tailwind.config.js
├── babel.config.js
├── metro.config.js
├── app.json
└── firestore.rules               # Starter security rules
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Firebase

Create a Firebase project and a Firestore database, then add your config in
**one** of these ways:

- Edit the `expo.extra` block in `app.json`, or
- Copy `.env.example` to `.env` and fill in the `EXPO_PUBLIC_FIREBASE_*` values.

> The app runs **without** Firebase configured — in that case stories are saved
> locally via AsyncStorage (demo/offline mode). Once valid credentials are
> present, it automatically switches to Firestore.

Deploy the included rules (optional, for development):

```bash
firebase deploy --only firestore:rules
```

### 3. Add app assets (optional)

`app.json` references `./assets/icon.png`, `splash.png`, `adaptive-icon.png`,
and `favicon.png`. Add your own, or remove those references for a quick start.

### 4. Run

```bash
npm run start      # then press i / a / w
npm run android
npm run ios
npm run web
```

## Data Models

```ts
interface Story {
  id: string;
  title: string;
  content: string;
  childName: string;
  age: number;
  language: "en" | "ur";
  category: "adventure" | "animals" | "islamic" | "fantasy" | "space";
  createdAt: number; // epoch ms
  userId?: string;
}

interface User {
  id: string;
  displayName?: string;
  preferredLanguage: "en" | "ur";
  createdAt: number;
}
```

## Plugging in a real AI model

Story generation lives in `src/services/storyGenerator.ts`. It ships with an
offline, template-based generator (English + Urdu) so the app works end to end.
To use a real LLM (e.g. the Claude API), implement `generateWithAI` and set
`USE_AI = true`.

## Scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
```
