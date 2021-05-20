import React, { createContext, memo, useEffect, useState } from 'react';
import { LANGUAGE } from '../constants/Common';
import { GetItem, SetItem } from '../Storages/ClientStorage';

import viMessages from 'devextreme/localization/messages/vi.json';
import { locale, loadMessages } from 'devextreme/localization';
import dictionary from '../locale/index';
import i18next from 'i18next';

const defaultState = {
    language: 'vi',
    setLanguage: () => { },
};

const SettingsContext = createContext(defaultState);

const SettingsProvider = ({ children }) => {
    const [language, setLanguage] = useState(defaultState.language);

    useEffect(() => {
        const prefLanguage = GetItem(LANGUAGE, 'local') || defaultState.language;
        locale(prefLanguage);
        loadMessages(viMessages);
        loadMessages(dictionary);
        setLanguage(prefLanguage);
    }, []);

    useEffect(() => {
        SetItem(LANGUAGE, language, 'local');
        i18next.changeLanguage(language);
        locale(language);
    }, [language]);

    return (
        <SettingsContext.Provider
            value={{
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
