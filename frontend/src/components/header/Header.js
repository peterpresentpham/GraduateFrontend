import { navigate } from "gatsby-link";
import React, { memo } from "react"
import { useTranslation } from "react-i18next"
import { JWT } from "../../constants/Common";
import { SetItem } from "../../Storages/ClientStorage";
import * as styles from './Header.module.css'

const Header = ({ user }) => {
    const { t } = useTranslation();
    const handleLogout = () =>{
        SetItem(JWT, '', 'local');
        navigate('/app/login');
    }

    return (
        <header class="h-24 sm:h-32 flex items-center">
            <div class="container mx-auto pl-8 flex items-center justify-between">
                <div class="uppercase text-blue-700 flex flex-col items-center">
                    <div class="text-2xl">Logo<strong class="font-bold">Company</strong></div>
                    <small class="tracking-widest">Your tagline goes here</small>
                </div>
                <div class="flex items-center">
                    <nav class="text-gray-900 tracking-widest text-sm font-bold lg:flex items-center hidden uppercase">
                        <a href="/app/home" class={styles.element}>
                            {t('header.home')}
                        </a>
                        <a href="/app/about" class={styles.element}>
                            {t('header.about')}
                        </a>
                        {user ?
                            (
                                <>
                                    <div class={styles.element} onClick={handleLogout}>
                                        {t('header.logout')}
                                    </div>
                                    <button>User</button>
                                </>
                            ) :
                            (<>
                                <a href="/app/login" class={styles.element}>
                                    {t('header.login')}
                                </a>
                                <a href="#" class={styles.element}>
                                    {t('header.register')}
                                </a>
                            </>)
                        }

                    </nav>
                    <button class="ml-4 w-6 h-6 flex flex-col lg:hidden mr-8">
                        <span class={styles.roundedSpan}></span>
                        <span class={styles.roundedSpan}></span>
                        <span class={styles.roundedSpan}></span>
                    </button>
                </div>
            </div>
        </header>

    )
}

export default memo(Header);
