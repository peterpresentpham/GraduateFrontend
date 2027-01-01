// The page Microsoft returns to inside the sign-in popup. It hands the result to the main window.
import { broadcastResponseToMainFrame } from '@azure/msal-browser/redirect-bridge';

void broadcastResponseToMainFrame();
