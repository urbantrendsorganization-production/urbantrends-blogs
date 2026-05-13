/**
 * Minimal typings for the Google Identity Services (GIS) JS library.
 * Loaded globally via `<Script src="https://accounts.google.com/gsi/client" />`
 * in `app/layout.tsx`.
 *
 * Only the subset we use is modelled here — see
 * https://developers.google.com/identity/oauth2/web/reference/js-reference
 */

export interface GoogleTokenResponse {
  access_token: string;
  expires_in: number;
  scope: string;
  token_type: string;
  error?: string;
  error_description?: string;
}

export interface GoogleTokenClient {
  requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
}

export interface GoogleTokenClientConfig {
  client_id: string;
  scope: string;
  callback: (response: GoogleTokenResponse) => void;
  error_callback?: (error: { type: string; message?: string }) => void;
}

interface GoogleAccountsOauth2 {
  initTokenClient: (config: GoogleTokenClientConfig) => GoogleTokenClient;
}

interface GoogleAccounts {
  oauth2: GoogleAccountsOauth2;
}

export interface GoogleGlobal {
  accounts: GoogleAccounts;
}

/** Type-safe accessor for the GIS global, or null if not yet loaded. */
export function getGoogle(): GoogleGlobal | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { google?: GoogleGlobal }).google;
  return candidate?.accounts?.oauth2 ? candidate : null;
}
