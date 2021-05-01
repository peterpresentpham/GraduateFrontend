import { navigate } from "gatsby-link";
import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import { ADMIN, STUDENT, TEACHER } from "../constants/Common";
import { UserEvent } from "../constants/ContextEvent";
import { useUserDispatch } from "../contexts/UserContext";
import Header from "../components/header/Header";
import Footer from '../components/footer/Footer';
import * as styles from './index.module.css';

const Landing = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();

    const handleLogin = (role) => {
        userDispatch({
            type: UserEvent.INIT_ROLE,
            payload: role
        })
        navigate('/login');
    }

    return (
        <main className="bg-white font-open-sans">
            <Header />
            <div className="container mx-auto px-8 py-8 lg:py-40 relative flex flex-col lg:flex-row items-center">
                <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
                    <h1 className="text-center lg:text-left text-3xl sm:text-5xl font-light text-blue-700 leading-tight mb-4">Our recruiting strategy
                        <strong className="font-black text-3xl sm:text-4xl block">hit your hiring plan</strong>
                    </h1>
                    <p className="text-center lg:text-left sm:text-lg text-gray-500 lg:pr-40 leading-relaxed">You must be able to convey information via phone, email, and in person. You want to make sure your tone is always professional but friendly.</p>
                    <a href="#" className="bg-blue-400 hover:bg-blue-500 mt-8 py-3 px-8 text-lg rounded-full font-bold uppercase text-white tracking-widest">Apply Now</a>
                    <div className="mt-16 lg:mt-24 flex">
                        <span className={styles.span}></span>
                        <span className={styles.span}></span>
                        <span className={styles.span}></span>
                    </div>
                </div>
                <div className="w-full sm:w-2/3 lg:absolute top-0 right-0 bottom-0 mt-16 lg:mr-8">
                    <div className="bg-grey-lighter min-h-screen flex flex-col">
                        <div className="container max-w-sm mx-auto flex-1 flex flex-col items-center justify-center px-1">
                            <div className="bg-blue-100 px-6 py-8 rounded shadow-md text-black w-full">
                                <h1 className="mb-8 text-3xl text-center">{t('login.text')}</h1>
                                <button className={styles.roleButton} onClick={() => handleLogin(STUDENT)}>
                                    {t('login.role.student')}
                                </button>
                                <button className={styles.roleButton} onClick={() => handleLogin(TEACHER)}>
                                    {t('login.role.teacher')}
                                </button>
                                <button className={styles.roleButton} onClick={() => handleLogin(ADMIN)}>
                                    {t('login.role.admin')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default memo(Landing);
