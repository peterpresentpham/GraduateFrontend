import { navigate } from 'gatsby-link';
import React, { memo, useState } from 'react'
import { Register } from '../../../api/user';
import { SUCCESS } from '../../../constants/Common';
import * as styles from './authentication.module.css';
import { Link } from 'gatsby';
import { ToastError } from '../../shared/CustomToast';
import LogoHust from '../../../images/Logo_Hust.webp';
import Input from '../../shared/input/Input';
import { useTranslation } from 'react-i18next';
import PasswordInput from '../../shared/input/PasswordInput';

const MainFormRegister = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const [emailRequire, setEmailRequire] = useState(false);
    const [usernameRequire, setUsernameRequire] = useState(false);
    const [passwordRequire, setPasswordRequire] = useState(false);
    const [comfirmRequire, setComfirmRequire] = useState(false);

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
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('register')}</h1>
                    <form className="mt-6" onSubmit={handleRegister} method="POST">
                        <div>
                            <label className={styles.labelText}>{t('email')}</label>
                            <Input onChange={(e) => setEmail(e.target.value)}
                                type="email" placeholder={t('microsoftAccountPlaceholder')}
                                isRequired={emailRequire}
                            />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('username')}</label>
                            <Input onChange={(e) => setUsername(e.target.value)}
                                placeholder={t('usernamePlaceholder')}
                                isRequired={usernameRequire}
                            />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('password')}</label>
                            <PasswordInput onChange={(e) => setPassword(e.target.value)}
                                placeholder={t('passwordPlaceholder')}
                                isRequired={passwordRequire}
                            />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{t('confirm')}</label>
                            <PasswordInput onChange={(e) => setConfirm(e.target.value)}
                                placeholder={t('confirmPlaceholder')}
                                isRequired={comfirmRequire}
                            />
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

export default memo(MainFormRegister);
