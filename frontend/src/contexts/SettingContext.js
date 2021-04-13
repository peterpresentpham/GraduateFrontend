import i18next from 'i18next';
import React, { createContext, memo, useEffect, useState } from 'react';
import { LANGUAGE } from '../constants/Common';
import { GetItem, SetItem } from '../Storages/ClientStorage';

const defaultState = {
    language: 'vi',
    setLanguage: () => { },
};

const SettingsContext = createContext(defaultState);

const SettingsProvider = ({ children }) => {
    const [language, setLanguage] = useState(defaultState.language);

    useEffect(() => {
        const prefLanguage = GetItem(LANGUAGE, 'local') || defaultState.language;
        setLanguage(prefLanguage);
    }, []);

    useEffect(() => {
        SetItem(LANGUAGE, language, 'local');
        console.log(language);
        i18next.changeLanguage(language);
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
