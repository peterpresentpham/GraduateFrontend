import React, { memo, useContext } from "react"
import StudentLayout from "../../components/shared/layout/StudentLayout"
import Input from '../../components/shared/input/Input';
import * as styles from './student.module.css'
import { useTranslation } from "react-i18next";
import cx from 'classnames'
import { languages } from '../../locale/i18n'
import { DarkDimmedTheme, DarkTheme, LightTheme } from "../../components/Svg";
import { DARK_THEME, AMOLED_THEME, LIGHT_THEME } from "../../constants/Common";
import SettingsContext from "../../contexts/SettingContext";
import { SelectBox } from "devextreme-react";
import PhotoUpload from "../../components/shared/PhotoUpload";

const Setting = () => {
    const { t } = useTranslation();
    const { theme, setTheme, language, setLanguage } = useContext(SettingsContext);

    const changeTheme = (theme) => {
        setTheme(theme);
    }

    const displayLanguage = (data) => {
        return (
            <div>{data.name}</div>
        )
    }

    const onLanguageChanged = (e) => {
        setLanguage(e.value);
    }

    return (
        <StudentLayout>
            <div className="box col-span-5 grid bg-primary-50" style={{ display: 'block' }}>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>{t('account')}</h2>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                        <div className="col-span-4">
                            <div className="mt-4">
                                <label className={styles.labelText}>{t('username')}</label>
                                <Input
                                    placeholder={t('usernamePlaceholder')}
                                />
                            </div>
                        </div>
                        <div className="col-span-2">
                            <div className="justify-center relative">
                                <div className="image overflow-hidden mt-4">
                                    <img className="w-60 h-60 rounded-full mx-auto"
                                        src={'https://avatars.githubusercontent.com/u/56115755?s=400&u=8b2b2cacef8a86211a47b1f6d5a59f499c23c428&v=4'} alt="" />
                                </div>
                                <PhotoUpload className="absolute bottom-2 right-3" />
                            </div>

                        </div>
                    </div>
                    <div>
                        <button className={cx(styles.button, styles.greenButton)}>
                            {t('save')}
                        </button>
                    </div>
                </div>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>{t('secure')}</h2>
                    </div>
                    <div className="p-5 pt-10">
                        <button className={cx(styles.button, styles.greenButton)}>
                            {t('changePassword')}
                        </button>
                    </div>
                </div>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>{t('language')}</h2>
                    </div>
                    <div className="p-5 pt-10">
                        <SelectBox
                            items={languages}
                            itemRender={displayLanguage}
                            onValueChanged={onLanguageChanged}
                            displayExpr="name"
                            valueExpr="code"
                            defaultValue={language}
                        />
                    </div>
                </div>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>{t('theme')}</h2>
                    </div>
                    <div className="flex justify-center p-5 pt-10">
                        <div className={theme == LIGHT_THEME ? cx('mr-10', styles.sectionThemeChoose) : cx('mr-10', styles.sectiontheme)}
                            onClick={() => changeTheme(LIGHT_THEME)}>
                            <LightTheme />
                            <div className={theme == LIGHT_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                {t('lightTheme')}
                            </div>
                        </div>
                        <div className={theme == DARK_THEME ? cx('mr-10', styles.sectionThemeChoose) : cx('mr-10', styles.sectiontheme)}
                            onClick={() => changeTheme(DARK_THEME)}>
                            <DarkTheme />
                            <div className={theme == DARK_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                {t('darkTheme')}
                            </div>
                        </div>
                        <div className={theme == AMOLED_THEME ? styles.sectionThemeChoose : styles.sectiontheme}
                            onClick={() => changeTheme(AMOLED_THEME)}>
                            <DarkDimmedTheme />
                            <div className={theme == AMOLED_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                {t('amoledTheme')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </StudentLayout>
    )
}

export default memo(Setting)
