import { navigate } from 'gatsby-link'
import React, { memo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Login } from '../../../api/user'
import { ADMIN, JWT, TEACHER, STUDENT, PAGE, HOME } from '../../../constants/Common'
import { SetItem } from '../../../Storages/ClientStorage'
import { ToastError } from '../../shared/CustomToast'
import { GoogleSvg } from '../../Svg'
import * as styles from './MainFormLogin.module.css'
import LogoHust from '../../../images/Logo_Hust.webp'
import { Link } from 'gatsby'

const MainFormLogin = () => {
    const { t } = useTranslation();
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    const handleLogin = (event) => {
        Login(username, password).then(res => {
            if (res.status) {
                const role = res.data.user.role;
                if (role.includes(STUDENT)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    navigate(`/student/home`);
                }
                else if (role.includes(TEACHER)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    navigate(`/teacher/home`);
                }
                else if (role.includes(ADMIN)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    navigate(`/admin/dashboard`);
                }
            }
            else ToastError(res.data.message);
        })
        event.preventDefault();
    }

    return (
        <section className="flex flex-col md:flex-row h-screen items-center">
            <div className={styles.backImage}>
                <div className="flex-none">
                    <Link to="/" className="cursor">
                        <img src={LogoHust} alt="" className="absolute top-10 left-10" style={{maxWidth: '70px'}} />
                    </Link>
                </div>

            </div>
            <div className="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div className="w-full h-100">
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('login.title')}</h1>
                    <form className="mt-6" onSubmit={handleLogin} method="POST">
                        <div>
                            <label className={styles.labelText}>{t('login.username')}</label>
                            <input type="text" placeholder={t('login.usernamePlaceholder')}
                                onChange={(e) => setUsername(e.target.value)}
                                className={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('login.password')}</label>
                            <input type="password" placeholder={t('login.passowordPlaceholder')}
                                minlength="6" className={styles.inputFocus} onChange={(e) => setPassword(e.target.value)}
                                required />
                        </div>
                        <div className="text-right mt-2">
                            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-700 focus:text-blue-700">{t('login.forgotPassword')}</a>
                        </div>
                        <button type="submit" className={styles.loginBut}>
                            {t('login.text')}
                        </button>
                    </form>
                    <hr className="my-6 border-gray-300 w-full" />
                    <button type="button" className={styles.googleBut}>
                        <div className="flex items-center justify-center">
                            <GoogleSvg />
                            <span className="ml-4">{t('login.loginWith.google')}</span>
                        </div>
                    </button>
                    <p className="mt-8">{t('login.needAccount')}
                        <a href="/app/register" className="text-blue-500 hover:text-blue-700 font-semibold">{t('login.createAccount')}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainFormLogin);
