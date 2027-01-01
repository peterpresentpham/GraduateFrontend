const env = import.meta.env;

export const APP_NAME = 'HUST Evaluate';

export const API_URL: string = env.VITE_API_URL || 'http://localhost:8080/v1';

export const microsoft = {
  clientId: env.VITE_MICROSOFT_CLIENT_ID ?? '',
  tenantId: env.VITE_MICROSOFT_TENANT_ID ?? '',
};
export const isMicrosoftEnabled = Boolean(microsoft.clientId && microsoft.tenantId);

export const firebase = {
  apiKey: env.VITE_FIREBASE_API_KEY ?? '',
  appId: env.VITE_FIREBASE_APP_ID ?? '',
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? '',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
};
export const isUploadEnabled = Boolean(firebase.apiKey && firebase.storageBucket);
