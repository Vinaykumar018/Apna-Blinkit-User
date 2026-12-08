# Apna Blinkit — Customer App (`apna-blinkit-user`)

React Native + Expo (TypeScript) customer mobile application for **Apna Blinkit** (*"Apni dukaan, ab aapke ghar!"*).

## Project handoff

- [Integration plan](docs/INTEGRATION_PLAN.md) — backend contract, phases, dependencies and acceptance criteria.
- [Work tracker](docs/TRACKER.md) — current state and the exact next task for another developer or laptop.

## Tech Stack

- **React Native + Expo (SDK 58)** with **TypeScript**
- **Expo Router** (`src/app/`) for file-based navigation
- **Redux Toolkit** (`src/store/`) for global state management
- **Axios** (`src/core/network/apiClient.ts`) for REST API integration
- **Expo SecureStore** (`src/core/storage/secureStorage.ts`) for auth token storage
- **AsyncStorage** (`src/core/storage/asyncStorage.ts`) for local preferences
- **Rubik** & **Noto Sans Devanagari** fonts via `@expo-google-fonts/*`

## Folder Structure

```text
apna-blinkit-user/
├── src/
│   ├── app/              # Expo Router routes only
│   ├── config/           # Environment & API endpoint constants
│   ├── core/             # Network, storage, theme, constants, utils
│   ├── store/            # Redux Toolkit store & typed hooks
│   ├── shared/           # Reusable components, hooks, types
│   └── features/         # Feature-first modules (home, auth, cart, etc.)
├── assets/               # images, icons, fonts, animations
├── tests/
├── .env.example
├── app.json
├── package.json
└── tsconfig.json
```

## Getting Started

1. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_BASE_URL` to your local backend IP/URL.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Open **Expo Go** on iOS/Android (on the same Wi-Fi) and scan the QR code.
