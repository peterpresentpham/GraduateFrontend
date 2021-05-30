import React, { memo, useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext"
import SettingContext from '../../contexts/SettingContext';
import * as styles from './user.module.css'
import { UserEvent } from "../../constants/ContextEvent";
import { ChangePassword, UpdateUserProfile } from "../../api/user";
import { GetItem } from "../../Storages/ClientStorage";
import { AMOLED_THEME, DARK_THEME, JWT, LIGHT_THEME } from "../../constants/Common";
import { ToastError, ToastSuccess } from "../shared/CustomToast";
import Input from '../shared/input/Input';
import PhotoUpload from '../shared/PhotoUpload';
import cx from 'classnames'
import { SelectBox } from "devextreme-react";
import { DarkDimmedTheme, DarkTheme, LightTheme } from "../Svg";
import { languages } from '../../locale/i18n'
import { isEmpty, isEqual } from 'lodash'
import PasswordInput from "../shared/input/PasswordInput";

const CommonSetting = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const userDispatch = useUserDispatch();
    const [usernameRequire, setUsernameRequire] = useState(false);
    const [oldRequire, setOldRequire] = useState(false);
    const [newRequire, setNewRequire] = useState(false);
    const [comfirmRequire, setComfirmRequire] = useState(false);

    const [changePassword, setChange] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [comfirmPassword, setConfirmPassword] = useState('');
    const { theme, setTheme, language, setLanguage } = useContext(SettingContext);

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
        if (isEmpty(username)) setUsernameRequire(true);
        else setUsernameRequire(false);
        userDispatch({
            'type': UserEvent.ON_INPUT,
            'payload': { path: 'username', value: username }
        })
    }

    const onSave = async () => {
        if (isEmpty(user.username)) setUsernameRequire(true);
        else {
            delete user['role']
            delete user['id']
            const res = await UpdateUserProfile(user, GetItem(JWT, 'local'));
            if (res.status) ToastSuccess(t('success'));
            else ToastError(res.data);
        }
    }

    const showChangePassword = () => {
        setChange(!changePassword);
    }

    const onChangePassword = async () => {
        if (newPassword == comfirmPassword) {
            const res = await ChangePassword(oldPassword, newPassword, GetItem(JWT, 'local'));
            if (res.status) {
                ToastSuccess(t('success'));
                setChange(false);
                setOldPassword('');
                setNewPassword('');
                setConfirmPassword('');
            }
            else ToastError(res.data);
        }
    }

    const onOldPasswordChange = (e) => {
        if (/^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{8,}$/.test(e.target.value)) setOldRequire(false);
        else setOldRequire(true);
        setOldPassword(e.target.value);
    }

    const onNewPasswordChange = (e) => {
        if (/^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{8,}$/.test(e.target.value)) setNewRequire(false);
        else setNewRequire(true);
        setNewPassword(e.target.value);
    }

    const onComfirmPasswordChange = (e) => {
        if (!isEqual(e.target.value, newPassword)) setComfirmRequire(true);
        else setComfirmRequire(false);
        setConfirmPassword(e.target.value);
    }

    return (
        <>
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
                                value={user?.username} isRequired={usernameRequire}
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
                </div>
                <div>
                    <button className={cx(styles.button, styles.greenButton)}
                        onClick={onSave}>
                        {t('save')}
                    </button>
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
                                <PasswordInput isRequired={oldRequire}
                                    placeholder={t('password')}
                                    onChange={onOldPasswordChange}
                                    requireText={t('requirePatternPassword')}
                                />
                            </div>
                            <div className="mt-4">
                                <label className={styles.labelText}>{t('newPassword')}</label>
                                <PasswordInput isRequired={newRequire}
                                    placeholder={t('newPassword')}
                                    onChange={onNewPasswordChange}
                                    requireText={t('requirePatternPassword')}
                                />
                            </div>
                            <div className="mt-4">
                                <label className={styles.labelText}>{t('confirmPassword')}</label>
                                <PasswordInput isRequired={comfirmRequire}
                                    placeholder={t('confirmPassword')}
                                    onChange={onComfirmPasswordChange}
                                    requireText={t('requireComfirmPassword')}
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
        </>
    )
}

export default memo(CommonSetting);
