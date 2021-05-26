import React, { createContext, memo, useEffect, useState } from 'react';
import { DARK_THEME, LANGUAGE, LIGHT_THEME, THEME } from '../constants/Common';
import { GetItem, SetItem } from '../Storages/ClientStorage';
import themeConfig from '../../config/themeConfig';
import viMessages from 'devextreme/localization/messages/vi.json';
import { locale, loadMessages } from 'devextreme/localization';
import themes from "devextreme/ui/themes";
import dictionary from '../locale/index';
import i18next from 'i18next';

const defaultState = {
    theme: DARK_THEME,
    setTheme: () => { },
    language: 'vi',
    setLanguage: () => { },
};

const SettingsContext = createContext(defaultState);

const SettingsProvider = ({ children }) => {
    const [theme, setTheme] = useState(defaultState.theme);
    const [language, setLanguage] = useState(defaultState.language);

    useEffect(() => {
        const prefLanguage = GetItem(LANGUAGE, 'local') || defaultState.language;
        locale(prefLanguage);
        loadMessages(viMessages);
        loadMessages(dictionary);
        setLanguage(prefLanguage);
        // themes.current("material.blue.light");
    }, []);

    useEffect(() => {
        SetItem(THEME, theme, 'local');
        const colorConfig = themeConfig[theme];
        for (const [key, value] of Object.entries(colorConfig)) {
            document.documentElement.style.setProperty(key, value);
        }
    }, [theme])

    useEffect(() => {
        SetItem(LANGUAGE, language, 'local');
        i18next.changeLanguage(language);
        locale(language);
    }, [language]);

    return (
        <SettingsContext.Provider
            value={{
                theme,
                setTheme,
                language,
                setLanguage,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
};

export default SettingsContext;

const memoizedProvider = memo(SettingsProvider);

export { memoizedProvider as SettingsProvider };
