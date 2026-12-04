# Testing

Tested by: Jonah  |  Date: 2026-12-04  |  Device: Android Studio, Google Pixel 8
Supabase "Confirm email" setting: ON (new accounts must confirm their email before signing in)

## Test accounts

Four tester accounts were created. All four are confirmed and have full access to the authenticated area of the app.

| Account | Status | Access |
|---|---|---|
| tester1@example.com | Confirmed | Full access |
| tester2@example.com | Confirmed | Full access |
| tester3@example.com | Confirmed | Full access |
| tester4@example.com | Confirmed | Full access |

The account created during TC-01 is listed here if it is one of the four, otherwise it is an extra account used for the email confirmation tests (TC-01, TC-09, TC-10).

Passwords are in the README. They are throwaway passwords not used anywhere else.

## Test cases

### Sign-up
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-01 | Sign up with a new real email and a strong password | Spinner shows, then the "Check your email" screen with the correct address | Pass | |
| TC-02 | Sign up with an email that is already registered | Error under the email field: already registered, with a prompt to sign in. No crash | Pass | |
| TC-03 | Enter a weak password (e.g. abc) | Zod error under the password field; checklist shows unmet rules; no network request sent | Pass | |
| TC-04 | Password and confirm password do not match | "Passwords do not match" under the confirm field | Pass | |
| TC-05 | Enter an invalid email (e.g. abc@) | "Enter a valid email address" | Pass | |
| TC-06 | Leave the form empty and press Sign Up | Required messages on all fields | Pass | |
| TC-07 | Turn on airplane mode, submit a valid sign-up | Network error banner; button re-enables; no crash | Pass | |

### Sign-in
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-08 | Sign in with valid credentials (a confirmed tester account) | Spinner, then redirect to the authenticated area; profile shows the correct email | Pass | |
| TC-09 | Sign in with the TC-01 account before clicking the confirmation link | "Please confirm your email before signing in." | Pass | |
| TC-10 | Click the confirmation link in the email, then sign in with the same account | Sign-in succeeds and redirects to the authenticated area | Pass | |
| TC-11 | Sign in with the wrong password | "Incorrect email or password."; no crash | Pass | |
| TC-12 | Sign in with an email that does not exist | Same generic message as TC-11 | Pass | |
| TC-13 | Airplane mode, submit sign-in | Network error banner; no crash | Pass | |

### Navigation between Sign-In and Sign-Up
Sign-In and Sign-Up are linked, so a user with an account can move to Sign-In from Sign-Up, and a new user can move to Sign-Up from Sign-In.

| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-14 | On the Sign-Up screen, press the "Sign In" link | Sign-In screen opens | Pass | |
| TC-15 | On the Sign-In screen, press the "Sign Up" link | Sign-Up screen opens | Pass | |

### Sign-out
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-16 | Press Sign Out while signed in | Spinner, then Sign-In screen | Pass | |
| TC-17 | After TC-16, use the back gesture / back button | Cannot return to a protected screen | Pass | |
| TC-18 | Airplane mode, press Sign Out | Error banner shown, user stays signed in; retry works once online | Pass | |

### Protected routes and session restore
| ID | Steps | Expected | Result | Notes |
|---|---|---|---|---|
| TC-19 | While signed out, try to open a protected screen (home, explore, or by link) | Redirected to Sign-In; protected content never shows | Pass | |
| TC-20 | Sign in, fully close the app, reopen | Loading/splash screen, then the authenticated area without signing in again | Pass | |
| TC-21 | Sign out, fully close the app, reopen | Sign-In screen (session was cleared) | Pass | |
| TC-22 | Sign in, restart the Expo dev server and reload the app | Session restored | Pass | |

## Summary
- Passed: 22 / 22
- Failed: 0
- Bugs found: none. The app worked as expected in every flow, so no fixes were needed after testing.