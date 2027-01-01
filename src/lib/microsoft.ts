import { BrowserAuthError, PublicClientApplication } from '@azure/msal-browser';
import { microsoft } from '../config';

const client = new PublicClientApplication({
  auth: {
    clientId: microsoft.clientId,
    authority: `https://login.microsoftonline.com/${microsoft.tenantId}`,
    redirectUri: `${window.location.origin}/auth-redirect.html`,
  },
});

/** Sign in with Microsoft in a popup. Null when the user closes it. The backend checks the token. */
export async function getMicrosoftToken(): Promise<string | null> {
  await client.initialize();
  try {
    const result = await client.loginPopup({
      scopes: ['openid', 'profile', 'email'],
      prompt: 'select_account',
    });
    return result.idToken;
  } catch (error) {
    if (error instanceof BrowserAuthError && error.errorCode === 'user_cancelled') return null;
    throw error;
  }
}
