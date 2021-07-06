import { Link, navigate } from "gatsby"
import React, { memo, useState } from "react"
import * as styles from './authentication.module.css'
import LogoHust from '../../../images/Logo_Hust.webp'
import { useTranslation } from "react-i18next"
import Input from "../../shared/input/Input"
import cx from 'classnames'
import { CreateNewPassword, SendForgetPasswordCode, VerifyForgetPasswordCode } from "../../../api/user"
import { ToastError } from "../../shared/BaseToast"
import { isEmpty, isEqual } from 'lodash'
import PasswordInput from "../../shared/input/PasswordInput"

const MainForgetPasword = () => {
    const { t } = useTranslation();
    const [username, setUsername] = useState('');
    const [requireUsername, setRequireUsername] = useState(false);

    const [visibleCode, setVisibleCode] = useState(false);
    const [requireCode, setRequireCode] = useState(true);
    const [code, setCode] = useState('');

    const [newVisible, setNewVisible] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [requireNewPassword, setRequireNewPassword] = useState(false);
    const [comfirmPassword, setComfirmPassword] = useState('');
    const [requireComfirmPassword, setRequireComfirmPassword] = useState(false);

    const onUsernameChange = (e) => {
        if (isEmpty(e.target.value)) setRequireUsername(true);
        else setRequireUsername(false);
        setUsername(e.target.value);
    }

    const onNewPasswordChange = (e) => {
        if (/^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{8,}$/.test(e.target.value))
            setRequireNewPassword(false);
        else setRequireNewPassword(true);
        setNewPassword(e.target.value);
    }

    const onComfirmPasswordChange = (e) => {
        if (!isEqual(e.target.value, newPassword)) setRequireComfirmPassword(true);
        else setRequireComfirmPassword(false);
        setComfirmPassword(e.target.value);
    }

    const handleSendCode = async () => {
        if (!isEmpty(username)) {
            const res = await SendForgetPasswordCode(username);
            if (res.status) {
                setVisibleCode(true);
            }
            else ToastError(res.data);
        }
        else setRequireUsername(true);
    }

    const handleVerifycode = async () => {
        const res = await VerifyForgetPasswordCode(username, code);
        if (res.status) {
            setNewVisible(true);
        }
        else ToastError(res.data);
    }

    const handleCreateNewPassword = async () => {
        const res = await CreateNewPassword(username, newPassword);
        if (res.status) return navigate('/login');
        else ToastError(res.data);
    }

    const handleForgotPassword = async () => {
        if (!visibleCode) await handleSendCode();
        else if (!newVisible) await handleVerifycode();
        else await handleCreateNewPassword();
    }

    return (
        <section className={styles.commonSection}>
            <div className={styles.backImage}>
                <div className="flex-none">
                    <Link to="/" className="cursor">
                        <img src={LogoHust} alt="" className="absolute top-10 left-10" style={{ maxWidth: '70px' }} />
                    </Link>
                </div>
            </div>
            <div className={styles.mainSection}>
                <div className="w-full h-100">
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('forgotPassword')}</h1>
                    {!newVisible &&
                        <div className="mt-5">
                            {!visibleCode && <Input onChange={onUsernameChange}
                                label={t('username')}
                                placeholder={t('usernamePlaceholder')}
                                value={username} isRequired={requireUsername}
                            />}
                            {visibleCode && <div>
                                <Input maxlength="6" placeholder="- - - - - -"
                                    label={t('givePassword')}
                                    isRequired={requireCode} requireText={t('checkMailForgetPassword')}
                                    onChange={(e) => setCode(e.target.value)}
                                />
                            </div>}
                        </div>}
                    {newVisible &&
                        <div className="mt-5">
                            <PasswordInput onChange={onNewPasswordChange}
                                label={t('newPassword')} placeholder={t('newPassword')}
                                value={newPassword} isRequired={requireNewPassword}
                                requireText={t('requirePatternPassword')}
                            />
                            <PasswordInput onChange={onComfirmPasswordChange}
                                label={t('confirmPassword')} placeholder={t('confirmPassword')}
                                value={comfirmPassword} isRequired={requireComfirmPassword}
                                requireText={t('requireComfirmPassword')}
                                className="pt-5"
                            />
                        </div>}
                    <button className={cx("focus:outline-none", styles.loginBut)} onClick={() => handleForgotPassword()}>
                        {t('givePassword')}
                    </button>
                    <hr className="my-6 border-gray-300 w-full" />
                    <p className="mt-8">{`${t('aldreadyAccount')}? `}
                        <Link to="/login" className="text-blue-500 hover:text-blue-700 font-semibold">
                            {t('login')}
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainForgetPasword)
