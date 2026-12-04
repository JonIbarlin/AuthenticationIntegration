export const EMAIL_TAKEN = 'This email is already registered. Try signing in instead.';
export const NETWORK_ERROR = 'Network error. Check your internet connection and try again.';

export type AuthErrorResult = {
    field?: 'email'|'password'; // set when error belongs under a specific input
    message: string;
}

export function mapAuthError(error: unknown): AuthErrorResult {
    const e = error as any;
    const msg = String(e?.message ?? '').toLowerCase();

    if (e?.code === 'user_already_exists' || e?.code == 'email_exists' || msg.includes('aleady registered')) {
        return { field: 'email', message: EMAIL_TAKEN };
    }
    if (e?.code === 'weak_password' || msg.includes('password should')) {
        return { field: 'password', message: 'This password is too weak.' };
    }
    if (e?.code === 'invalid_credentials' || msg.includes('invalid login')) {
        return { message: 'invalid email or password' };
    }
    if (e?.status === 429 || e?.code === 'over_email_send_rate_limit') {
        return { message: 'Too many attempts. Please wait a minute and try again.'}
    }
    if (
        e?.name === 'AuthRetryableFetchError' ||
        e?.status === 0 ||
        msg.includes('network') ||
        msg.includes('fetch') ) {
            return { message: NETWORK_ERROR };
    }
    if (e?.code === 'session_expired' || e?.code === 'session_not_found') {
        return { message: 'Your session has expired. Please sign in again.' };
    }

    return { message: e?.message || 'Something went wrong. Please try again.'}
}

// Shared helper: any error in, readable string out. Use this in Sign-In and Sign-Out.
export function getAuthErrorMessage(error: unknown): string {
  return mapAuthError(error).message;
}