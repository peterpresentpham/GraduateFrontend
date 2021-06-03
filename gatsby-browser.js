/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/browser-apis/
 */

// You can delete this file if you're not using it
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core';
import 'firebase/analytics';
import 'firebase/auth';
import 'firebase/database';
import 'firebase/functions';
import 'firebase/storage';
import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";
import React from 'react';
import { SettingsProvider } from './src/contexts/SettingContext';
import { UserProvider } from './src/contexts/UserContext';
import { ModalProvider } from './src/contexts/ModalContext';
import { ClassProvider } from './src/contexts/ClassContext';
import { PublicationProvider } from './src/contexts/PublicationContext';
import { StorageProvider } from './src/contexts/StorageContext';
import { QuestionProvider } from './src/contexts/Questioncontext';

import { msalConfig } from './config/microsoftLoginConfig';
import './src/utils/dayjs';
import './src/locale/i18n';

import './src/styles/forms.css';
import './src/styles/global.css';
import './src/styles/shadows.css';
import './src/styles/tailwind.css';
import './src/styles/toastify.css';
import './src/styles/devexpress.css';

const theme = createMuiTheme({
	typography: {
		fontWeightRegular: 500,
		fontFamily: ['Montserrat', 'sans-serif'].join(','),
	},
});

const msalInstance = new PublicClientApplication(msalConfig);

export const wrapRootElement = ({ element }) => (
	<MsalProvider instance={msalInstance}>
		<SettingsProvider>
			<MuiThemeProvider theme={theme}>
				<ModalProvider>
					<PublicationProvider>
						<ClassProvider>
							<UserProvider>
								<StorageProvider>
									<QuestionProvider>
										{element}
									</QuestionProvider>
								</StorageProvider>
							</UserProvider>
						</ClassProvider>
					</PublicationProvider>
				</ModalProvider>
			</MuiThemeProvider>
		</SettingsProvider>
	</MsalProvider>
);
