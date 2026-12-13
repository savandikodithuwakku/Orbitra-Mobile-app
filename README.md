# Orbit

Orbit is a space news discovery app for the **Space & Science** domain. It helps readers find current stories from across the space industry, search by keyword, filter by news source, and save articles to revisit later. Its “Smart search twist” is a debounced search bar combined with source chips, so search and filtering work together without sending a request for every keystroke.

## Tech stack

- Expo (managed), React Native, and strict TypeScript
- React Navigation with typed auth and app navigation stacks
- Redux Toolkit for client state and RTK Query for API data
- Redux Persist with AsyncStorage for favourites and settings
- Expo SecureStore for the authentication token
- React Hook Form and Zod for validated auth forms
- React Native Gesture Handler and Reanimated for swipe actions and animations
- Jest and React Native Testing Library

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the Expo development server:

   ```sh
   npx expo start
   ```

3. Open the app in Expo Go or a development build and log in with the demo account:

   - Username: `emilys`
   - Password: `emilyspass`

Registration is simulated by DummyJSON and does not persist newly registered users. Use the demo account if a new account cannot log in.

## Why the Spaceflight News API?

The [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4) provides spaceflight and science articles through a public API with no API key required. Its article records include headlines, summaries, publishers, publication dates, authors, links, and images, which lets Orbit focus on discovering and presenting relevant stories without maintaining its own news database.

## Screenshots

Add app screenshots in `screenshots/` and replace these placeholders:

| Screen | Screenshot |
| --- | --- |
| Login | `screenshots/login.png` |
| Home | `screenshots/home.png` |
| Details | `screenshots/details.png` |
| Favourites | `screenshots/favourites.png` |
| Search + filter chips | `screenshots/search-and-filters.png` |

## Architecture overview

```text
src/
├── components/                 # Shared themed UI components
├── features/
│   ├── auth/                   # Auth API, forms, validation, token storage
│   ├── articles/               # Article API, cards, Home and Details screens
│   ├── favourites/             # Favourites slice, button and screen
│   └── settings/               # Settings slice and Profile screen
├── hooks/                      # Shared hooks, including debounced values
├── navigation/                 # Typed navigators and route param lists
├── store/                      # Redux store and typed hooks
├── test-utils.tsx              # Shared themed test render helper
└── theme/                      # Light/dark color and UI tokens
```

**Data flow:** Screens and components call hooks and dispatch actions. RTK Query hooks fetch and cache server data; Redux slices hold client state such as auth status, favourites, and settings. Redux Persist stores favourites and settings in AsyncStorage, while the auth token is stored separately in Expo SecureStore.

## State management choice

- **RTK Query for server state:** article lists, article details, login, and simulated registration are modeled as queries and mutations. RTK Query manages request status and cached API responses.
- **Slices for client state:** Redux Toolkit slices manage the current auth session, favourite article snapshots, and theme settings. The token itself remains in SecureStore and is excluded from Redux Persist.

## Tests and code quality

```sh
npm test
npm run lint
npm run typecheck
npm run format
```

## Bonus features

- Search waits 400 ms after typing and combines with single-select news source chips.
- Favourites can be toggled from article cards and details, or removed by swiping a row.
- Favourites and the light/dark mode preference persist across app restarts.
- Article details include author and publication information and can open the original story.
- Registration form validates inputs and explains DummyJSON’s simulated registration behavior.
- Accessible controls, loading/error/empty states, and a bundled NASA Earth-at-night background image.

## Key decisions

<!-- Add key decisions here. -->
