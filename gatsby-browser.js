/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/browser-apis/
 */

// You can delete this file if you're not using it
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core';
import React from 'react';
import { SettingsProvider } from './src/contexts/SettingContext';
import { UserProvider } from './src/contexts/UserContext';
import { SwitchProvider } from './src/contexts/SwitchContext';
import { ModalProvider } from './src/contexts/ModalContext';
import { AccuracyProvider } from './src/contexts/AccuracyContext';
import { ClassProvider } from './src/contexts/ClassContext';
import { PublicationProvider } from './src/contexts/PublicationContext';
import './src/i18n';
import './src/utils/dayjs';
import './src/styles/forms.css';
import './src/styles/global.css';
import './src/styles/shadows.css';
import './src/styles/tailwind.css';
import './src/styles/toastify.css';

const theme = createMuiTheme({
	typography: {
		fontWeightRegular: 500,
		fontFamily: ['Montserrat', 'sans-serif'].join(','),
	},
});

export const wrapRootElement = ({ element }) => (
	<SettingsProvider>
		<MuiThemeProvider theme={theme}>
			<AccuracyProvider>
				<ModalProvider>
					<SwitchProvider>
						<PublicationProvider>
							<ClassProvider>
								<UserProvider>
									{element}
								</UserProvider>
							</ClassProvider>
						</PublicationProvider>
					</SwitchProvider>
				</ModalProvider>
			</AccuracyProvider>
		</MuiThemeProvider>
	</SettingsProvider>
);
