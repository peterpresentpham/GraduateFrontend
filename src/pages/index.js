import React, { memo } from "react"
import Header from "../components/header/Header";
import Footer from '../components/footer/Footer';
import * as styles from './index.module.css';
import { LandingSvg } from "../components/Svg";
import { useTranslation } from "react-i18next";

const Landing = () => {
    const { t } = useTranslation();

    return (
        <main className="bg-white font-open-sans">
            <Header />
            <div class={styles.containerLayout}>
                <div class="lg:w-1/2 flex flex-col items-center lg:items-start">
                    <a href="/login" class={styles.loginButton}>
                        {t('login')}
                    </a>
                </div>
                <div class="w-full sm:w-2/3 lg:absolute top-0 right-0 bottom-0 mt-16 lg:mr-8">
                    <LandingSvg />
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default memo(Landing);
