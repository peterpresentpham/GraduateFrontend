import { Link, navigate } from "gatsby"
import React, { memo, useState } from "react"
import * as styles from './authentication.module.css'
import LogoHust from '../../../images/Logo_Hust.webp'
import { useTranslation } from "react-i18next"
import Input from "../../shared/input/Input"
import cx from 'classnames'
import { ForgetPassword } from "../../../api/user"
import { SUCCESS } from "../../../constants/Common"
import { ToastError } from "../../shared/CustomToast"

const MainForgetPasword = () => {
    const { t } = useTranslation();
    const [username, setUsername] = useState('');

    const handleForgotPassword = () => {
        ForgetPassword(username).then(res => {
            if (res.status == SUCCESS) navigate('/login');
            else ToastError(res.data);
        })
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
                    <h1 className="text-xl md:text-2xl font-bold leading-tight mt-12">{t('forgotPassword')}</h1>
                    <form className="mt-6" onSubmit={handleForgotPassword} method="POST">
                        <div>
                            <label className={styles.labelText}>{t('givePassword')}</label>
                            <Input onChange={e => setUsername(e.target.value)}
                                placeholder={t('usernamePlaceholder')}
                                value={username} isRequired={true}
                            />
                        </div>
                        <div className="text-right mt-2">
                        </div>
                        <button type="submit" className={cx("focus:outline-none", styles.loginBut)}>
                            {t('givePassword')}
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

export default memo(MainForgetPasword)
