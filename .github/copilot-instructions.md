# Orbit – space news discovery app (IN3210 Assignment 2)
- Expo (managed) + React Native + TypeScript strict. Install Expo-compatible libs with `npx expo install`.
- Navigation: React Navigation, typed param lists. Auth stack vs main app. Bottom tabs: Home, Favourites, Profile. Home tab is a stack: Home -> Details (param: articleId only).
- State: Redux Toolkit + RTK Query. redux-persist (AsyncStorage) ONLY for favourites and settings. Auth token ONLY in expo-secure-store, never persisted by redux-persist.
- Auth: DummyJSON (https://dummyjson.com): POST /auth/login, GET /auth/me (Bearer token), simulated register POST /users/add.
- Data: Spaceflight News API v4 (https://api.spaceflightnewsapi.net/v4, no key): GET /articles/?limit&search&news_site&ordering=-published_at and GET /articles/{id}/.
- UI: all colours/spacing/typography/radius from src/theme tokens (light+dark). Feather icons only (@expo/vector-icons). Touch targets >= 48dp. Use the attached OrbitX showcase as visual direction: dark space-inspired surfaces, bright purple accents, rounded article cards, clear typography, and consistent bottom tabs.
- Feature-based folders: src/features/<feature>/{api,components,screens,hooks,types}. Keep API calls, state and UI separate.
- No `any`. Small reusable components. After every change `npm run lint` and `npm run typecheck` must pass.
- Do only what each prompt asks; don't add unrequested features or libraries.
