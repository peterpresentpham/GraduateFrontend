import { Link } from '@reach/router'
import React, { memo } from 'react'
import { useTranslation } from 'react-i18next'
import GoogleSvg from '../../svg/GoogleSvg'
import * as styles from './MainFormLogin.module.css'

const MainFormLogin = () => {
    const { t } = useTranslation();

    return (
        <section class="flex flex-col md:flex-row h-screen items-center">
            <div class="bg-indigo-600 hidden lg:block w-full md:w-1/2 xl:w-2/3 h-screen">
                <img src="https://source.unsplash.com/random" alt="" class="w-full h-full object-cover" />
            </div>
            <div class="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div class="w-full h-100">
                    <h1 class="text-xl md:text-2xl font-bold leading-tight mt-12">{t('login.title')}</h1>
                    <form class="mt-6" action="#" method="POST">
                        <div>
                            <label class={styles.labelText}>{t('login.username')}</label>
                            <input type="text" name="" id="" placeholder={t('login.usernamePlaceholder')} class={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div class="mt-4">
                            <label class={styles.labelText}>{t('login.password')}</label>
                            <input type="password" name="" id="" placeholder={t('login.passowordPlaceholder')} minlength="6" class={styles.inputFocus} required />
                        </div>
                        <div class="text-right mt-2">
                            <a href="#" class="text-sm font-semibold text-gray-700 hover:text-blue-700 focus:text-blue-700">{t('login.forgotPassword')}</a>
                        </div>
                        <button type="submit" class="w-full block bg-indigo-500 hover:bg-indigo-400 focus:bg-indigo-400 text-white font-semibold rounded-lg px-4 py-3 mt-6">
                            {t('login.text')}
                        </button>
                    </form>
                    <hr class="my-6 border-gray-300 w-full" />
                    <button type="button" class="w-full block bg-white hover:bg-gray-100 focus:bg-gray-100 text-gray-900 font-semibold rounded-lg px-4 py-3 border border-gray-300">
                        <div class="flex items-center justify-center">
                            <GoogleSvg />
                            <span class="ml-4">{t('login.loginWith.google')}</span>
                        </div>
                    </button>
                    <p class="mt-8">{t('login.needAccount')}
                        <Link to="/app/Register" class="text-blue-500 hover:text-blue-700 font-semibold">{t('login.createAccount')}</Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainFormLogin);
