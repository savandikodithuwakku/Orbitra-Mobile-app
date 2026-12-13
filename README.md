# Orbitra

Orbitra is a mobile discovery app for people interested in space and science. It brings together news from space publishers and lets readers search, filter, explore article details, and save favourites.

| Assignment detail | Value                                      |
| ----------------- | ------------------------------------------ |
| Module            | IN3210 – Cross-Platform Mobile Development |
| Assignment        | Assignment 2                               |
| Student           | Savandi Kodithuwakku (234112H)             |
| Domain            | Space & Science                            |
| Assigned twist    | Smart Search                               |

## Features

- Sign in and simulated registration with DummyJSON and validated forms.
- Browse live space news, view article details, and open the original article.
- Search by keyword with a 400 ms debounce and filter by news source.
- Loading, error, retry, and empty states.
- Add or remove favourites from article cards and details; favourites persist across app restarts.
- View profile information and log out.
- Switch between light and dark themes; the preference persists across restarts.
- Animated favourite controls and swipe-to-remove actions.

## Getting started

Install Node.js and npm. Use Expo Go on a compatible mobile device, or set up an Android emulator.

```sh
git clone https://github.com/savandikodithuwakku/Orbitra-Mobile-app.git
cd Orbitra-Mobile-app
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` while an Android emulator is running. If your local network prevents a connection, try `npx expo start --tunnel`. A development build may be needed if Expo Go does not support the installed SDK or native dependencies.

### Demo account

| Field    | Value        |
| -------- | ------------ |
| Username | `emilys`     |
| Password | `emilyspass` |

DummyJSON simulates registration but does not permanently create accounts. Use the demo credentials to sign in. Internet access is required for authentication and live news.

## Screenshots

Add screenshots at the listed paths to replace these placeholders.

| Screen       | Screenshot path                      |
| ------------ | ------------------------------------ |
| Login        | `screenshots/login.png`              |
| Home         | `screenshots/home.png`               |
| Details      | `screenshots/details.png`            |
| Favourites   | `screenshots/favourites.png`         |
| Smart Search | `screenshots/search-and-filters.png` |
| No results   | `screenshots/search-empty.png`       |

## Technology stack

| Area                   | Technology                                           |
| ---------------------- | ---------------------------------------------------- |
| Mobile framework       | Expo, React Native, TypeScript                       |
| Navigation             | React Navigation (native stack and bottom tabs)      |
| State and API requests | Redux Toolkit, RTK Query                             |
| Persistence            | Redux Persist, AsyncStorage, Expo SecureStore        |
| Forms                  | React Hook Form, Zod                                 |
| UI                     | Shared theme tokens, Feather icons                   |
| Animations             | React Native Reanimated, Gesture Handler             |
| Testing and quality    | Jest, React Native Testing Library, ESLint, Prettier |

## API integration

The [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4) fits the assigned domain: it provides real articles, publishers, images, summaries, and publication dates without requiring an API key. DummyJSON provides demo authentication. The app does not require a custom backend.

| Method | Endpoint                              | Purpose                             |
| ------ | ------------------------------------- | ----------------------------------- |
| `POST` | DummyJSON `/auth/login`               | Sign in                             |
| `POST` | DummyJSON `/users/add`                | Simulated registration              |
| `GET`  | DummyJSON `/auth/me`                  | Restore user session                |
| `GET`  | Spaceflight News `/v4/articles/`      | Browse, search, and filter articles |
| `GET`  | Spaceflight News `/v4/articles/{id}/` | Load article details                |

## Architecture

```text
src/
|-- components/             # Shared UI components
|-- features/
|   |-- auth/               # Authentication, validation, and token storage
|   |-- articles/           # News API, Home, and Details
|   |-- favourites/         # Saved articles and favourite controls
|   `-- settings/           # Profile and theme settings
|-- hooks/                  # Shared hooks, including debounce
|-- navigation/             # Typed stacks and tabs
|-- store/                  # Redux configuration and typed hooks
`-- theme/                  # Colours, spacing, typography, and radius
```

Screens use hooks to request API data and dispatch Redux actions. RTK Query manages remote data and request states. Redux slices manage client state. Favourites and theme settings persist through AsyncStorage; the authentication token is stored separately in Expo SecureStore.

Favourites and theme settings are device-wide for this app installation, not scoped to a signed-in account. Logging out does not remove saved favourites.

### Navigation

```text
Root
|-- Auth stack: Login -> Register
`-- Main tabs
    |-- Home stack: Home -> Details (articleId)
    |-- Favourites
    `-- Profile
```

The Details screen receives only the article ID and requests its own article data.

## State management

RTK Query handles article and authentication requests, caching, and request status. Redux Toolkit slices manage the current session, favourites, and theme settings. The access token is saved with Expo SecureStore. Redux Persist uses AsyncStorage for favourites and settings only; authentication state and API caches are excluded from persistence.

## Smart Search

The search input updates immediately, while the custom debounce hook waits 400 ms before updating the API search argument. Source chips add a news-site filter to the same request. When no articles match, the app shows a no-results state with an option to clear the search and filters.

## Bonus features

- Persistent dark mode, controlled from the Profile screen.
- Animated favourite controls and swipe-to-remove actions.
- Additional component tests for common UI interactions and accessibility.

## Testing and code quality

Run these commands from the project root:

```sh
npm run lint
npm run typecheck
npm test
```

For Expo dependency diagnostics, run `npx expo-doctor`.

## Key decisions

1. **State management:** Redux Toolkit keeps shared state in one place, while RTK Query handles requests, caching, and loading states.
2. **Separate storage:** Expo SecureStore holds the sensitive access token. Favourites and theme preferences use AsyncStorage through Redux Persist.
3. **Search design:** A 400 ms debounce reduces unnecessary requests while keeping the input responsive. Source filters narrow results without adding another screen.
4. **Navigation:** Passing only the article ID keeps navigation parameters small and lets Details retrieve its own data.
5. **UI consistency:** Shared theme tokens and reusable components support a consistent appearance across screens and themes.

## AI usage

See [AI_USAGE.md](AI_USAGE.md) for details about AI assistance and the changes made during development.
