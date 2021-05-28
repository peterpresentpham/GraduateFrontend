import React, { memo, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import Input from "../../components/shared/input/Input"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { DarkDimmedTheme, DarkTheme, LightTheme } from "../../components/Svg"
import { AMOLED_THEME, DARK_THEME, JWT, LIGHT_THEME } from "../../constants/Common"
import cx from 'classnames'
import * as styles from './teacher.module.css'
import { SelectBox } from "devextreme-react"
import { languages } from '../../locale/i18n'
import SettingsContext from "../../contexts/SettingContext"
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext"
import { ChangePassword, GetUserProfile, UpdateUserProfile } from "../../api/user"
import { GetItem } from "../../Storages/ClientStorage"
import { UserEvent } from "../../constants/ContextEvent"
import { ToastError, ToastSuccess } from "../../components/shared/CustomToast"
import PhotoUpload from "../../components/shared/PhotoUpload"

const Setting = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const [changePassword, setChange] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [comfirmPassword, setConfirmPassword] = useState('');
    const userDispatch = useUserDispatch();
    const { theme, setTheme, language, setLanguage } = useContext(SettingsContext);

    useEffect(() => {
        (async () => {
            const result = await GetUserProfile(GetItem(JWT, 'local'));
            if (result.status) {
                userDispatch({
                    'type': UserEvent.INIT_USER,
                    'payload': result.data
                })
            }
            else ToastError(result.data);
        })();
    }, []);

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

    const changeUsername = (username) => {
        userDispatch({
            'type': UserEvent.ON_INPUT,
            'payload': { path: 'username', value: username }
        })
    }

    const onSave = async () => {
        delete user['role']
        delete user['id']
        const res = await UpdateUserProfile(user, GetItem(JWT, 'local'));
        if (res.status) ToastSuccess(t('success'));
        else ToastError(res.data);
    }

    const showChangePassword = () => {
        setChange(!changePassword);
    }

    const onChangePassword = async () => {
        if (newPassword == comfirmPassword) {
            const res = await ChangePassword(oldPassword, newPassword);
            if (res.status) ToastSuccess(t('success'));
            else ToastError(res.data);
        }
    }

    return (
        <TeacherLayout>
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
                                    value={user?.username}
                                    onChange={(e) => changeUsername(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-span-2">
                            <div className="justify-center relative">
                                <div className="image overflow-hidden mt-4">
                                    <img className="w-60 h-60 rounded-full mx-auto"
                                        src={user?.avatar_url} alt="" />
                                </div>
                                <PhotoUpload className="absolute bottom-2 right-3" />
                            </div>
                        </div>
                        <div>
                            <button className={cx(styles.button, styles.greenButton)}
                                onClick={onSave}>
                                {t('save')}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="ml-5 mt-10 mr-10 mb-5">
                    <div className={styles.lineSection}>
                        <h2 className={styles.settingHeading}>{t('secure')}</h2>
                    </div>
                    <div className="p-5 pt-10 grid grid-cols-6 gap-2">
                        <div className="col-span-2">
                            <button className={cx(styles.button, styles.greenButton)} onClick={showChangePassword}>
                                {!!changePassword ? t('cancel') : t('changePassword')}
                            </button>
                        </div>
                        <div className="col-span-4">
                            <div className={!!changePassword ? styles.changePasswordShow : styles.changePasswordHide}>
                                <div className="mt-4">
                                    <label className={styles.labelText}>{t('password')}</label>
                                    <Input type="password"
                                        placeholder={t('password')}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                    />
                                </div>
                                <div className="mt-4">
                                    <label className={styles.labelText}>{t('newPassword')}</label>
                                    <Input type="password"
                                        placeholder={t('newPassword')}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                </div>
                                <div className="mt-4">
                                    <label className={styles.labelText}>{t('confirmPassword')}</label>
                                    <Input type="password"
                                        placeholder={t('confirmPassword')}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                                <div className="pt-5 justify-center">
                                    <button className={cx(styles.button, styles.greenButton, 'w-1/3')}
                                        onClick={onChangePassword}>
                                        {t('submit')}
                                    </button>
                                </div>
                            </div>
                        </div>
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
        </TeacherLayout>
    )
}

export default memo(Setting);
