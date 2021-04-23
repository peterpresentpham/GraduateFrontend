import { navigate } from 'gatsby-link';
import React, { memo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Register } from '../../../api/user';
import { SUCCESS } from '../../../constants/Common';
import * as styles from './MainFormRegister.module.css'

const MainForm = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const handleRegister = (event) => {
        if (password == confirm) {
            Register(username, password, email).then(res => {
                if (res.status == SUCCESS) navigate('/app/login');
            })
        }
        event.preventDefault();
    }

    return (
        <section className="flex flex-col md:flex-row h-screen items-center">
            <div className="bg-indigo-600 hidden lg:block w-full md:w-1/2 xl:w-2/3 h-screen">
                <img src="https://source.unsplash.com/random" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 xl:w-1/3 h-screen px-6 lg:px-16 xl:px-12 flex items-center justify-center">
                <div className="w-full h-100">
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('register.title')}</h1>
                    <form className="mt-6" onSubmit={handleRegister} method="POST">
                        <div>
                            <label className={styles.labelText}>{t('register.email')}</label>
                            <input type="email" placeholder={t('register.emailPlaceholder')}
                                onChange={(e) => setEmail(e.target.value)}
                                className={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div>
                            <label className={styles.labelText}>{t('register.username')}</label>
                            <input type="text" placeholder={t('register.usernamePlaceholder')}
                                onChange={(e) => setUsername(e.target.value)}
                                className={styles.inputFocus} autofocus autocomplete required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('register.password')}</label>
                            <input type="password" placeholder={t('register.passowordPlaceholder')} minlength="6"
                                onChange={(e) => setPassword(e.target.value)}
                                className={styles.inputFocus} required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('register.confirm')}</label>
                            <input type="password" placeholder={t('register.confirmPlaceholder')} minlength="6"
                                onChange={(e) => setConfirm(e.target.value)}
                                className={styles.inputFocus} required />
                        </div>
                        <button type="submit" className="w-full block bg-indigo-500 hover:bg-indigo-400 focus:bg-indigo-400 text-white font-semibold rounded-lg px-4 py-3 mt-6">
                            {t('register.text')}
                        </button>
                    </form>
                    <hr className="my-6 border-gray-300 w-full" />
                    <p className="mt-8">{t('register.aldreadyAccount')}
                        <a href="/app/login" className="text-blue-500 hover:text-blue-700 font-semibold">{t('register.loginAccount')}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainForm);
