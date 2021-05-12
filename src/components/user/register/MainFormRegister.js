import { formatMessage } from 'devextreme/localization';
import { navigate } from 'gatsby-link';
import React, { memo, useState } from 'react'
import { Register } from '../../../api/user';
import { SUCCESS } from '../../../constants/Common';
import * as styles from './MainFormRegister.module.css';
import cx from 'classnames'
import { ToastError } from '../../shared/CustomToast';

const MainForm = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const handleRegister = (event) => {
        if (password == confirm) {
            Register(username, password, email).then(res => {
                if (res.status == SUCCESS) navigate('/app/login');
                else ToastError(res.data);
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
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{formatMessage('register')}</h1>
                    <form className="mt-6" onSubmit={handleRegister} method="POST">
                        <div>
                            <label className={styles.labelText}>{formatMessage('email')}</label>
                            <input type="email" placeholder={formatMessage('emailPlaceholder')}
                                onChange={(e) => setEmail(e.target.value)}
                                className={cx(styles.inputBorder, styles.inputFocus)}
                                autofocus autocomplete required />
                        </div>
                        <div>
                            <label className={styles.labelText}>{formatMessage('username')}</label>
                            <input type="text" placeholder={formatMessage('usernamePlaceholder')}
                                onChange={(e) => setUsername(e.target.value)}
                                className={cx(styles.inputBorder, styles.inputFocus)}
                                autofocus autocomplete required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{formatMessage('password')}</label>
                            <input type="password" placeholder={formatMessage('passowordPlaceholder')} minlength="6"
                                onChange={(e) => setPassword(e.target.value)}
                                className={cx(styles.inputBorder, styles.inputFocus)} required />
                        </div>
                        <div className="mt-4">
                            <label className={styles.labelText}>{formatMessage('confirm')}</label>
                            <input type="password" placeholder={formatMessage('confirmPlaceholder')} minlength="6"
                                onChange={(e) => setConfirm(e.target.value)}
                                className={cx(styles.inputBorder, styles.inputFocus)} required />
                        </div>
                        <button type="submit"
                            className="w-full block bg-indigo-500 hover:bg-indigo-400 focus:outline-none focus:bg-indigo-400 text-white font-semibold rounded-lg px-4 py-3 mt-6">
                            {formatMessage('register')}
                        </button>
                    </form>
                    <hr className="my-6 border-gray-300 w-full" />
                    <p className="mt-8">{formatMessage('aldreadyAccount')}
                        <a href="/login" className="text-blue-500 hover:text-blue-700 font-semibold">{formatMessage('login')}</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default memo(MainForm);
