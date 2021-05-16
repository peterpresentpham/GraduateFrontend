import { navigate } from 'gatsby-link'
import React, { memo, useState } from 'react'
import { Login } from '../../../api/user'
import { ADMIN, JWT, TEACHER, STUDENT, PAGE, HOME } from '../../../constants/Common'
import { SetItem } from '../../../Storages/ClientStorage'
import { ToastError } from '../../shared/CustomToast'
import * as styles from './MainFormLogin.module.css'
import LogoHust from '../../../images/Logo_Hust.webp'
import { Link } from 'gatsby'
import { formatMessage } from 'devextreme/localization'
import cx from 'classnames';

const MainFormLogin = () => {
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    const handleLogin = (event) => {
        event.preventDefault();
        Login(username, password).then(res => {
            if (res.status) {
                const role = res.data.user.role;
                if (role.includes(STUDENT)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    return navigate(`/student/home`);
                }
                else if (role.includes(TEACHER)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    return navigate(`/teacher/home`);
                }
                else if (role.includes(ADMIN)) {
                    SetItem(JWT, res.data.token, 'local');
                    SetItem(PAGE, HOME);
                    return navigate(`/admin/dashboard`);
                }
            }
            else ToastError(res.data);
        })
    }

    return (
        <section className="flex flex-col md:flex-row h-screen items-center">
            <div className={styles.backImage}>
                <div className="flex-none">
                    <Link to="/" className="cursor">
                        <img src={LogoHust} alt="" className="absolute top-10 left-10" style={{ maxWidth: '70px' }} />
                    </Link>
                </div>

            </div>
            <div className="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div className="w-full h-100">
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{formatMessage('login')}</h1>
                    <form className="mt-6" onSubmit={handleLogin} method="POST">
                        <div>
                            <label className={styles.labelText}>{formatMessage('username')}</label>
                            <input type="text" placeholder={formatMessage('usernamePlaceholder')}
                                onChange={(e) => setUsername(e.target.value)}
                                className={cx(styles.inputFocus, styles.inputBorder)}
                                autofocus autocomplete required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{formatMessage('password')}</label>
                            <input type="password" placeholder={formatMessage('passwordPlaceholder')}
                                minLength="6" className={cx(styles.inputFocus, styles.inputBorder)}
                                onChange={(e) => setPassword(e.target.value)}
                                required />
                        </div>
                        <div className="text-right mt-2">
                            <a href="#" className="text-sm font-semibold text-gray-700 hover:text-blue-700 focus:text-blue-700">{formatMessage('forgotPassword')}</a>
                        </div>
                        <button type="submit" className={cx("focus:outline-none", styles.loginBut)}>
                            {formatMessage('login')}
                        </button>
                    </form>
                    <hr className="my-6 border-gray-300 w-full" />
                    {/* <button type="button" className={styles.googleBut}>
                        <div className="flex items-center justify-center">
                            <GoogleSvg />
                            <span className="ml-4">{t('login.loginWith.google')}</span>
                        </div>
                    </button> */}
                    <p className="mt-8">{formatMessage('needAccount')}
                        <a href="/app/register" className="text-blue-500 hover:text-blue-700 font-semibold">{formatMessage('createAccount')}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainFormLogin);
