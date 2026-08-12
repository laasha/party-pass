// Google Identity Services (GIS) — One Tap + Button Sign-In
// Requires VITE_GOOGLE_CLIENT_ID environment variable

export interface GoogleUser {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

// Decode JWT token from Google credential response
export function parseJwt(token: string): GoogleUser | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload) as GoogleUser;
  } catch {
    return null;
  }
}

let scriptLoaded = false;
let scriptLoading = false;
const callbacks: Array<() => void> = [];

function loadGoogleScript(): Promise<void> {
  return new Promise((resolve) => {
    if (scriptLoaded) return resolve();
    if (scriptLoading) {
      callbacks.push(resolve);
      return;
    }

    scriptLoading = true;

    const existing = document.getElementById('google-gsi-script');
    if (existing) {
      existing.addEventListener('load', () => {
        scriptLoaded = true;
        resolve();
        callbacks.forEach((cb) => cb());
      });
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-gsi-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      scriptLoaded = true;
      resolve();
      callbacks.forEach((cb) => cb());
    };
    script.onerror = () => resolve(); // fail silently
    document.head.appendChild(script);
  });
}

export async function renderGoogleButton(
  containerId: string,
  onSuccess: (user: GoogleUser) => void
): Promise<boolean> {
  try {
    const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID as string | undefined;

    if (!clientId) {
      console.warn('[GoogleAuth] VITE_GOOGLE_CLIENT_ID is not set.');
      return false;
    }

    await loadGoogleScript();

    const google = (window as any).google;
    if (!google?.accounts?.id) {
      console.warn('[GoogleAuth] Google Identity Services failed to load.');
      return false;
    }

    google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: { credential: string }) => {
        try {
          const user = parseJwt(response.credential);
          if (user) onSuccess(user);
        } catch (e) {
          console.error('[GoogleAuth] Callback error:', e);
        }
      },
      auto_select: false,
      cancel_on_tap_outside: true
    });

    const container = document.getElementById(containerId);
    if (!container) return false;

    container.innerHTML = '';
    google.accounts.id.renderButton(container, {
      theme: 'filled_blue',
      size: 'large',
      shape: 'pill',
      text: 'signin_with',
      width: Math.max(container.offsetWidth || 280, 240),
      locale: 'ka'
    });

    return true;
  } catch (err) {
    console.error('[GoogleAuth] Error rendering Google button:', err);
    return false;
  }
}

export function triggerGooglePopup(onSuccess: (user: GoogleUser) => void) {
  const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID as string | undefined;
  if (!clientId) return;

  loadGoogleScript().then(() => {
    const google = (window as any).google;
    if (!google?.accounts?.id) return;

    google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: { credential: string }) => {
        try {
          const user = parseJwt(response.credential);
          if (user) onSuccess(user);
        } catch (e) {
          console.error('[GoogleAuth] Callback error:', e);
        }
      }
    });

    google.accounts.id.prompt();
  });
}

export function signOutGoogle() {
  try {
    const google = (window as any).google;
    if (google?.accounts?.id) {
      google.accounts.id.disableAutoSelect();
    }
  } catch (e) {
    console.error('[GoogleAuth] SignOut error:', e);
  }
}

export function isGoogleAuthAvailable(): boolean {
  const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID as string | undefined;
  return Boolean(clientId && clientId.trim().length > 0);
}
