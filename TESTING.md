# Testing

Tested by: Jonah  |  Date: 2026-12-03  |  Device: Android Studio, Google Pixel 8
Supabase "Confirm email" setting: ON (new accounts must confirm their email before signing in)

## Test accounts

| Account | Purpose | How created |
|---|---|---|
| tester1@example.com | Main account for sign-in, sign-out and session tests | Supabase dashboard (Authentication → Users → Add user, Auto Confirm) |
| tester2@example.com | Sign-up and email confirmation flow (TC-01, TC-09, TC-10) | Sign-Up screen in the app; a real inbox is needed for the confirmation link |

Passwords are in the README. They are throwaway passwords not used anywhere else.

## Test cases

### Sign-up
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-01 | Sign up with a new real email and a strong password | Spinner shows, then the "Check your email" screen with the correct address | Pass | |
| TC-02 | Sign up with an email that is already registered | Error under the email field: already registered. No crash | Pass | |
| TC-03 | Enter a weak password (e.g. abc) | Zod error under the password field; checklist shows unmet rules; no network request sent | Pass | |
| TC-04 | Password and confirm password do not match | "Passwords do not match" under the confirm field | Pass | |
| TC-05 | Enter an invalid email (e.g. abc@) | "Enter a valid email address" | Pass | |
| TC-06 | Leave the form empty and press Sign Up | Required messages on all fields | Pass | |
| TC-07 | Turn on airplane mode, submit a valid sign-up | Network error banner; button re-enables; no crash | Pass | |

### Sign-in
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-08 | Sign in with valid credentials (test1) | Spinner, then redirect to the authenticated area; profile shows the correct email | Pass | |
| TC-09 | Sign in with the TC-01 account before clicking the confirmation link | "Please confirm your email before signing in." | Pass | |
| TC-10 | Click the confirmation link in the email, then sign in with the same account | Sign-in succeeds and redirects to the authenticated area | Pass | |
| TC-11 | Sign in with the wrong password | "Incorrect email or password."; no crash | Pass | |
| TC-12 | Sign in with an email that does not exist | Same generic message as TC-11 | Pass | |
| TC-13 | Airplane mode, submit sign-in | Network error banner; no crash | Pass | |

### Sign-out
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-14 | Press Sign Out while signed in | Spinner, then Sign-In screen | Pass | |
| TC-15 | After TC-14, use the back gesture / back button | Cannot return to a protected screen | Pass | |
| TC-16 | Airplane mode, press Sign Out | Error banner shown, user stays signed in; retry works once online | Pass | |

### Protected routes and session restore
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-17 | While signed out, try to open a protected screen (home, explore, or by link) | Redirected to Sign-In; protected content never shows | Pass | |
| TC-18 | Sign in, fully close the app, reopen | Loading/splash screen, then the authenticated area without signing in again | Pass | |
| TC-19 | Sign out, fully close the app, reopen | Sign-In screen (session was cleared) | Pass | |
| TC-20 | Sign in, restart the Expo dev server and reload the app | Session restored | Pass | |

## Summary
- Passed: 20 / 20
- Failed: 0
