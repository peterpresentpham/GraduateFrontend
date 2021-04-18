import { navigate } from 'gatsby-link'
import React, { memo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Login } from '../../../api/user'
import { JWT } from '../../../constants/Common'
import { UserEvent } from '../../../constants/ContextEvent'
import { useUserDispatch } from '../../../contexts/UserContext'
import { SetItem } from '../../../Storages/ClientStorage'
import { ToastError } from '../../shared/CustomToast'
import { GoogleSvg } from '../../Svg'
import * as styles from './MainFormLogin.module.css'

const MainFormLogin = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');

    const handleLogin = (event) => {
        Login(username, password).then(res => {
            if (res.status) {
                // userDispatch({
                //     type: UserEvent.INIT_USER,
                //     payload: res.data
                // })
                SetItem(JWT, res.data.token, 'local')
                navigate('/app/home')
            }
            else ToastError(res.data);
        })
        event.preventDefault();
    }

    return (
        <section class="flex flex-col md:flex-row h-screen items-center">
            <div class="bg-indigo-600 hidden lg:block w-full md:w-1/2 xl:w-2/3 h-screen">
                <img src="https://source.unsplash.com/random" alt="" class="w-full h-full object-cover" />
            </div>
            <div class="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div class="w-full h-100">
                    <h1 class="text-xl md:text-2xl font-bold leading-tight mt-12">{t('login.title')}</h1>
                    <form class="mt-6" onSubmit={handleLogin} method="POST">
                        <div>
                            <label class={styles.labelText}>{t('login.username')}</label>
                            <input type="text" placeholder={t('login.usernamePlaceholder')}
                                onChange={(e) => setUsername(e.target.value)}
                                class={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div class="mt-4">
                            <label class={styles.labelText}>{t('login.password')}</label>
                            <input type="password" placeholder={t('login.passowordPlaceholder')}
                                minlength="6" class={styles.inputFocus}
                                onChange={(e) => setPassword(e.target.value)}
                                required />
                        </div>
                        <div class="text-right mt-2">
                            <a href="#" class="text-sm font-semibold text-gray-700 hover:text-blue-700 focus:text-blue-700">{t('login.forgotPassword')}</a>
                        </div>
                        <button type="submit" class={styles.loginBut}>
                            {t('login.text')}
                        </button>
                    </form>
                    <hr class="my-6 border-gray-300 w-full" />
                    <button type="button" class={styles.googleBut}>
                        <div class="flex items-center justify-center">
                            <GoogleSvg />
                            <span class="ml-4">{t('login.loginWith.google')}</span>
                        </div>
                    </button>
                    <p class="mt-8">{t('login.needAccount')}
                        <a href="/app/register" class="text-blue-500 hover:text-blue-700 font-semibold">{t('login.createAccount')}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainFormLogin);
