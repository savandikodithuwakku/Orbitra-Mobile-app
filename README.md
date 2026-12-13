# Orbitra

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

| Screen                   | Screenshot                           |
| ------------------------ | ------------------------------------ |
| Login                    | `screenshots/login.png`              |
| Home                     | `screenshots/home.png`               |
| Details                  | `screenshots/details.png`            |
| Favourites               | `screenshots/favourites.png`         |
| Smart Search and filters | `screenshots/search-and-filters.png` |
| No search results        | `screenshots/search-and-filters.png` |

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

## Bonus feature

### Persistent Dark Mode

Orbitra supports light and dark themes. Users can change the theme using the toggle on the Profile screen. The selected theme is stored using Redux Persist and AsyncStorage, so the preference is retained after restarting the application.

## Additional features

- Animated favourite button using React Native Reanimated.
- Swipe-to-remove functionality in the Favourites screen.
- Pull-to-refresh for article discovery, where supported.
- Responsive layouts and accessible touch targets.
- Component tests using React Native Testing Library.
- Link to the full original article.

## Key decisions

### 1. Why I chose Redux Toolkit and RTK Query

I chose Redux Toolkit to manage shared application state such as authentication, favourites and theme settings. I used RTK Query to handle API requests because it simplifies fetching, caching, loading states and error handling. This also helps me keep the API logic separate from the UI components.

### 2. Why I used separate storage mechanisms

I used Expo SecureStore to save authentication tokens securely instead of using AsyncStorage. I used AsyncStorage with Redux Persist for favourites and theme preferences because these are ordinary application preferences that need to remain available after restarting the app.

### 3. How I implemented Smart Search

My assigned twist is Smart Search. I implemented a custom debounce hook that waits 400 milliseconds after the user stops typing before updating the search request. This reduces unnecessary API calls. I also added filter chips for news sources and an empty state with a clear option when no articles match.

### 4. Why I chose Expo and TypeScript

I chose Expo because it simplifies React Native development and testing on Android devices. TypeScript helps identify errors early and makes the navigation parameters, API responses and application state easier to maintain.

### 5. Why I chose the Spaceflight News API

I selected the Spaceflight News API because my assigned domain is Space & Science. It provides real article information, supports keyword searching and includes details such as article titles, images, summaries, sources and publication dates.

## Developer

- **Name:** Savandi Kodithuwakku
- **Index Number:** 234112H
- **Module:** IN3210 – Cross-Platform Mobile Development
- **University:** University of Moratuwa
- **Assignment:** Assignment 2 – Build Your Own Discovery App
- **Domain:** Space & Science
- **Assigned Twist:** Smart Search
