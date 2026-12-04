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
   Open `.env` and add your Supabase **Project URL** and **`anon` `public` key** to `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
4. **Run the app:**
   ```bash
   npx expo start
   ```
 
## Supabase Project Setup Notes
 
- **Authentication Provider:** Email/Password provider enabled under **Authentication → Providers → Email**.
- **Email Confirmation:** Enabled
- **Session Storage:** Sessions persist across restarts via `@react-native-async-storage/async-storage` with `autoRefreshToken` managed by React Native `AppState`.
 
## Test Accounts
 
| Flow       | Email              | Password       | Expected Behaviour                              |
| :--------- | :----------------- | :------------- | :---------------------------------------------- |
| Valid User | `tester1@example.com` | `Tester1!` | Signs in and persists session across app reload |
| Valid User | `tester2@example.com` | `Tester2!` | Signs in and persists session across app reload |
| Valid User | `tester3@example.com` | `Tester3!` | Signs in and persists session across app reload |
| Valid User | `tester4@example.com` | `Tester4!` | Signs in and persists session across app reload |
 
## Team Attribution List
 
- **Jon (Supabase Setup, Security & Repo Management):**
  - Created and configured the Supabase project with Email/Password Auth.
  - Implemented `lib/supabase.ts` (`SupabaseService` singleton with `AsyncStorage` session persistence and `AppState` token refresh).
  - Set up `.env.example` and `.gitignore` so credentials are never committed.
  - Initialized the repository, managed branches and pull request merges.
  - Wrote `README.md` (setup steps, Supabase notes) and compiled this attribution list.
 
- **Simon (Session Handling & Protected Routes):**
  - Built `src/context/auth-context.tsx` (`AuthProvider` + `useAuth`): restores the Supabase session on launch with `getSession()` and listens for changes with `onAuthStateChange`.
  - Built `src/components/loading-screen.tsx`, shown while the session is being restored.
  - Set up `(auth)` and `(app)` route groups and protected them in `src/app/_layout.tsx` using `Stack.Protected`, so logged-out users can't reach app screens.
  - Removed the template `(tabs)` folder replaced by the new route groups.
 
- **Guilherme (Sign-Up Screen & Validation):**
  - Built `src/app/(auth)/sign-up.tsx` with React Hook Form, using the shared `components/ui` components and linked to Sign-In.
  - Wrote the sign-up Zod schema and password rules in `lib/validation/auth.ts` (email, password strength, confirm password).
  - Built `PasswordChecklist` (live password rules) and `CheckEmailNotice` (shown when email confirmation is required).
  - Handled sign-up errors (email taken, weak password, network errors) and the loading state.
 
- **Yassine (Sign-In Screen & Shared UI Components):**
  - Added `primary`, `border`, `error` and `errorBackground` colours (light and dark mode) to `src/constants/theme.ts`.
  - Built the shared components in `src/components/ui/`: `FormInput` (React Hook Form `Controller` with Zod error display), `Button` (loading spinner, disabled while loading) and `ErrorBanner`.
  - Built `src/app/(auth)/sign-in.tsx` with React Hook Form and a Zod schema, loading state, clear error messages, and a link to Sign-Up.
 
- **Jonah (Authenticated Area, Error Helper & Testing):**
  - Built the shared error helper `lib/auth-errors.ts` (`getAuthErrorMessage()`), turning Supabase errors into readable messages, including unconfirmed email.
  - Built the Profile screen `src/app/(app)/index.tsx` showing the signed-in user's email, with a Sign-Out button, loading state and error handling.
  - Tested all auth flows end-to-end, documented results in `TESTING.md`, and created the test account.
