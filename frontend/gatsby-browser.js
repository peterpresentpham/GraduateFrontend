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
import './src/i18n';
import './src/styles/global.css';
import './src/styles/toastify.css';
import './src/styles/tailwind.css';

const theme = createMuiTheme({
	typography: {
		fontWeightRegular: 500,
		fontFamily: ['Montserrat', 'sans-serif'].join(','),
	},
});

export const wrapRootElement = ({ element }) => (
	<SettingsProvider>
		<MuiThemeProvider theme={theme}>
			<UserProvider>
				{element}
			</UserProvider>
		</MuiThemeProvider>
	</SettingsProvider>
);
