import { navigate } from 'gatsby-link'
import React, { memo, useEffect, useState } from 'react'
import { Login, MicrosoftLogin } from '../../../api/user'
import { ADMIN, JWT, TEACHER, STUDENT } from '../../../constants/Common'
import { SetItem } from '../../../Storages/ClientStorage'
import { ToastError } from '../../shared/CustomToast'
import * as styles from './authentication.module.css'
import LogoHust from '../../../images/Logo_Hust.webp'
import { useMsal, useAccount } from '@azure/msal-react'
import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { loginRequest, protectedResources } from "../../../../config/microsoftLoginConfig";
import { useTranslation } from 'react-i18next'
import Input from '../../shared/input/Input'
import { isEmpty } from 'lodash'
import { Link } from 'gatsby'
import cx from 'classnames';
import { MicrosoftSvg } from '../../Svg'
import PasswordInput from '../../shared/input/PasswordInput'

const MainFormLogin = () => {
    const { t } = useTranslation();
    const [microsoftClick, setMicrosoftClick] = useState(false);
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [requireUsername, setRequireUsername] = useState(false);
    const [requirePassword, setRequirePassword] = useState(false);
    const { instance, accounts, inProgress } = useMsal();
    const account = useAccount(accounts[0] || {});

    const handleUsername = (e) => {
        if (isEmpty(e.target.value)) setRequireUsername(true);
        else setRequireUsername(false);
        setUsername(e.target.value);
    }

    const handlePassword = (e) => {
        if (isEmpty(e.target.value)) setRequirePassword(true);
        else setRequirePassword(false);
        setPassword(e.target.value);
    }

    const swidthPage = (response) => {
        setMicrosoftClick(false);
        const role = response.data.user.role;

        if (role.includes(STUDENT)) {
            SetItem(JWT, response.data.token, 'local');
            return navigate(`/student/home`);
        }
        else if (role.includes(TEACHER)) {
            SetItem(JWT, response.data.token, 'local');
            return navigate(`/teacher/home`);
        }
        else if (role.includes(ADMIN)) {
            SetItem(JWT, response.data.token, 'local');
            return navigate(`/admin/dashboard`);
        }
    }

    useEffect(() => {
        if (account && microsoftClick && inProgress === "none") {
            instance.acquireTokenSilent({
                scopes: protectedResources.graphMe.scopes,
                account: account
            }).then((response) => {
                MicrosoftLogin(response['account']).then(res => {
                    if (res.status) swidthPage(res);
                    else ToastError(res.data);
                })
            }).catch((error) => {
                if (error instanceof InteractionRequiredAuthError) {
                    if (account && inProgress === "none") {
                        instance.acquireTokenPopup({
                            scopes: protectedResources.graphMe.scopes,
                        }).then((response) => {
                            MicrosoftLogin(response['account']).then(res => {
                                if (res.status) swidthPage(res)
                                else ToastError(res.data);
                            })
                        }).catch(error => ToastError(error));
                    }
                }
            })
        }
    }, [account, inProgress, instance])

    const handleLogin = async () => {
        if (isEmpty(username)) setRequireUsername(true);
        else if (isEmpty(password)) setRequirePassword(true);
        else {
            const res = await Login(username, password);
            if (res.status) return swidthPage(res);
            else {
                alert(res.data);
                ToastError(res.data);
            }
        }
    }

    const microsoftLogin = () => {
        setMicrosoftClick(true);
        instance.loginPopup(loginRequest);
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
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('login')}</h1>
                    <div className="mt-5">
                        <label className={styles.labelText}>{t('username')}</label>
                        <Input onChange={e => handleUsername(e)}
                            placeholder={t('usernamePlaceholder')}
                            value={username} isRequired={requireUsername}
                        />
                    </div>
                    <div className="mt-4">
                        <label className={styles.labelText}>{t('password')}</label>
                        <div className="relative">
                            <PasswordInput onChange={(e) => handlePassword(e)}
                                placeholder={t('passwordPlaceholder')}
                                value={password} isRequired={requirePassword}
                            />
                        </div>
                    </div>
                    <div className="text-right mt-2">
                        <Link to="/forget-password" className="text-sm font-semibold text-gray-700 hover:text-blue-700 focus:text-blue-700">
                            {`${t('forgotPassword')}?`}
                        </Link>
                    </div>
                    <button className={cx("focus:outline-none", styles.loginBut)}
                        onClick={handleLogin}>
                        {t('login')}
                    </button>
                    <hr className="my-6 border-gray-300 w-full" />
                    <button type="button" className={cx("focus:outline-none", styles.microsoftBut)}
                        onClick={() => microsoftLogin()}>
                        <div className="flex items-center justify-center">
                            <MicrosoftSvg />
                            <span className="ml-4">{t('loginMicrosoft')}</span>
                        </div>
                    </button>
                    {/* <p className="mt-8">{`${t('needAccount')} `}
                        <Link to="/register" className="text-blue-500 hover:text-blue-700 font-semibold">
                            {t('createAccount')}
                        </Link>
                    </p> */}
                </div>
            </div>
        </section>
    )
}

export default memo(MainFormLogin);
