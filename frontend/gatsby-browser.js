/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/browser-apis/
 */

// You can delete this file if you're not using it
import React from 'react';
import { SettingsProvider } from './src/contexts/SettingContext';
import './src/i18n';
import './src/styles/global.css';

export const wrapRootElement = ({ element }) => (
    <SettingsProvider>
                {element}
    </SettingsProvider>
  );
