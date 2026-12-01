# Expo Supabase Authentication App

A React Native (Expo) application integrating Supabase Auth for user sign-up, sign-in, sign-out, persistent session restoration, and protected route groups.

## Prerequisites

- Node.js (LTS)
- Expo Go on a physical device or an Android/iOS emulator
- A Supabase project with Email/Password authentication enabled

## Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your Supabase **Project URL** (`https://rljehbcrcinbobgcdxoy.supabase.co`) and **`anon` `public` key** to `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
4. **Run the app:**
   ```bash
   npx expo start
   ```

## Supabase Project Setup Notes

- **Authentication Provider:** Email/Password provider enabled under **Authentication → Providers → Email**.
- **Email Confirmation:** [Enabled / Disabled — update to match your Supabase dashboard setting].
- **Session Storage:** Sessions persist across restarts via `@react-native-async-storage/async-storage` with `autoRefreshToken` managed by React Native `AppState`.

## Test Accounts

_(To be completed by Guilherme during end-to-end testing)_

| Flow       | Email              | Password       | Expected Behaviour                              |
| :--------- | :----------------- | :------------- | :---------------------------------------------- |
| Valid User | `test@example.com` | `Password123!` | Signs in and persists session across app reload |

## Team Attribution List

- **Jon (Supabase Setup, Security & Repo Management):**
  - Created and configured the Supabase project (`rljehbcrcinbobgcdxoy`) with Email Auth.
  - Implemented `lib/supabase.ts` (`SupabaseService` singleton with `AsyncStorage` persistence and `AppState` token refresh).
  - Configured `.env`, `.env.example`, and `.gitignore` to keep credentials out of version control.
  - Initialized repository structure, managed branches/PR merges, wrote `README.md`, and compiled the final attribution list.
- **Simon (Session Handling & Protected Routes):**
  - _[Add specific files, `AuthProvider`, and `(auth)` / `(app)` routing work]_
- **Jonah (Sign-Up Screen & Validation):**
  - _[Add specific files, Zod schema, and error/loading states]_
- **Yassine (Sign-In Screen & Shared UI Components):**
  - _[Add specific files, `FormInput`, `Button`, `ErrorBanner`, theme, and Zod schema]_
- **Guilherme (Authenticated Area, Error Helper & Testing):**
  - _[Add specific files, `getAuthErrorMessage()`, Sign-Out flow, and `TESTING.md`]_
