import React, { memo, useEffect, useState } from "react"
import StudentLayout from "../../components/shared/layout/StudentLayout"
import Input from '../../components/shared/input/Input';
import * as styles from './student.module.css'
import { useTranslation } from "react-i18next";
import cx from 'classnames'
import { DarkDimmedTheme, DarkTheme, LightTheme } from "../../components/Svg";
import { DARK_THEME, AMOLED_THEME, LIGHT_THEME } from "../../constants/Common";

const Setting = () => {
    const { t } = useTranslation();
    const [setting, setSetting] = useState(null);

    useEffect(() => {
        setSetting(LIGHT_THEME);
    }, [])

    const changeTheme = (theme) => {
        setSetting(theme);
    }

    return (
        <StudentLayout>
            <div className="box col-span-5 grid bg-primary-50" style={{ display: 'block' }}>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>Account</h2>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                        <div className="col-span-4">
                            <div className="mt-4">
                                <label className={styles.labelText}>{t('username')}</label>
                                <Input
                                    placeholder={t('usernamePlaceholder')}
                                />
                            </div>
                            <div className="mt-4">
                                <button className={cx(styles.button, styles.greenButton)}>
                                    Change password
                                </button>
                            </div>
                        </div>
                        <div className="col-span-2">
                            <div className="image overflow-hidden mt-4">
                                <img className="w-60 h-60 rounded-full mx-auto" src={'https://avatars.githubusercontent.com/u/56115755?s=400&u=8b2b2cacef8a86211a47b1f6d5a59f499c23c428&v=4'} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>Theme</h2>
                    </div>
                    <div className="flex justify-center p-5 pt-10">
                        <div className={setting == LIGHT_THEME ? cx('mr-10', styles.sectionThemeChoose) : cx('mr-10', styles.sectiontheme)}
                            onClick={() => changeTheme(LIGHT_THEME)}>
                            <LightTheme />
                            <div className={setting == LIGHT_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                Default light
                            </div>
                        </div>
                        <div className={setting == DARK_THEME ? cx('mr-10', styles.sectionThemeChoose) : cx('mr-10', styles.sectiontheme)}
                            onClick={() => changeTheme(DARK_THEME)}>
                            <DarkTheme />
                            <div className={setting == DARK_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                Default dark
                            </div>
                        </div>
                        <div className={setting == AMOLED_THEME ? styles.sectionThemeChoose : styles.sectiontheme}
                            onClick={() => changeTheme(AMOLED_THEME)}>
                            <DarkDimmedTheme />
                            <div className={setting == AMOLED_THEME ? styles.sectionThemeTextChoose : styles.sectionthemText}>
                                Amoled
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </StudentLayout>
    )
}

export default memo(Setting)
