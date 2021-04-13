import React, { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from '@reach/router';
import * as styles from './MainFormRegister.module.css'

const MainForm = () => {
    const { t } = useTranslation();

    return (
        <section class="flex flex-col md:flex-row h-screen items-center">
            <div class="bg-indigo-600 hidden lg:block w-full md:w-1/2 xl:w-2/3 h-screen">
                <img src="https://source.unsplash.com/random" alt="" class="w-full h-full object-cover" />
            </div>
            <div class="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div class="w-full h-100">
                    <h1 class="text-xl md:text-2xl font-bold leading-tight mt-12">{t('register.title')}</h1>
                    <form class="mt-6" action="#" method="POST">
                    <div>
                            <label class={styles.labelText}>{t('register.email')}</label>
                            <input type="email" name="" id="" placeholder={t('register.emailPlaceholder')} class={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div>
                            <label class={styles.labelText}>{t('register.username')}</label>
                            <input type="text" name="" id="" placeholder={t('register.usernamePlaceholder')} class={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div class="mt-4">
                            <label class={styles.labelText}>{t('register.password')}</label>
                            <input type="password" name="" id="" placeholder={t('register.passowordPlaceholder')} minlength="6" class={styles.inputFocus} required />
                        </div>
                        <div class="mt-4">
                            <label class={styles.labelText}>{t('register.confirm')}</label>
                            <input type="password" name="" id="" placeholder={t('register.confirmPlaceholder')} minlength="6" class={styles.inputFocus} required />
                        </div>
                        <button type="submit" class="w-full block bg-indigo-500 hover:bg-indigo-400 focus:bg-indigo-400 text-white font-semibold rounded-lg px-4 py-3 mt-6">
                            {t('register.text')}
                        </button>
                    </form>
                    <hr class="my-6 border-gray-300 w-full" />
                    <p class="mt-8">{t('register.aldreadyAccount')}
                        <Link to="/app/Login" class="text-blue-500 hover:text-blue-700 font-semibold">{t('register.loginAccount')}</Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainForm);
