import { navigate } from 'gatsby-link';
import React, { memo, useState } from 'react'
import { Register } from '../../../api/user';
import { SUCCESS } from '../../../constants/Common';
import * as styles from './MainFormRegister.module.css';
import { Link } from 'gatsby';
import { ToastError } from '../../shared/CustomToast';
import LogoHust from '../../../images/Logo_Hust.webp';
import Input from '../../shared/input/Input';
import { useTranslation } from 'react-i18next';

const MainForm = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const handleRegister = (event) => {
        if (password == confirm) {
            Register(username, password, email).then(res => {
                if (res.status == SUCCESS) navigate('/login');
                else ToastError(res.data);
            })
        }
        event.preventDefault();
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
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('register')}</h1>
                    <form className="mt-6" onSubmit={handleRegister} method="POST">
                        <div>
                            <label className={styles.labelText}>{t('email')}</label>
                            <Input onChange={(e) => setEmail(e.target.value)}
                                isRequired type="email" placeholder={t('microsoftAccountPlaceholder')} />
                        </div>
                        <div>
                            <label className={styles.labelText}>{t('username')}</label>
                            <Input onChange={(e) => setUsername(e.target.value)}
                                isRequired placeholder={t('usernamePlaceholder')} />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('password')}</label>
                            <Input onChange={(e) => setPassword(e.target.value)}
                                isRequired type="password" placeholder={t('passwordPlaceholder')} />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('confirm')}</label>
                            <Input onChange={(e) => setConfirm(e.target.value)}
                                isRequired type="password" placeholder={t('confirmPlaceholder')} />
                        </div>
                        <button type="submit"
                            className="w-full block bg-indigo-500 hover:bg-indigo-400 focus:outline-none focus:bg-indigo-400 text-white font-semibold rounded-lg px-4 py-3 mt-6">
                            {t('register')}
                        </button>
                    </form>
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

export default memo(MainForm);
