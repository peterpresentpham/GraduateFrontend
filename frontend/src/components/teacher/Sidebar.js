import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import { AnnouncementSvg, ChartSvg, CoursesSvg, HomeSvg, LogoutSvg, PublicationSvg, SettingSvg, UserSvg } from "../Svg";
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { useUserDispatch } from "../../contexts/UserContext";
import { UserEvent } from "../../constants/ContextEvent";
import { navigate } from "gatsby-link";

const Sidebar = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();

    const handleSwitchPage = () => {

    }

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        navigate('/app/login')
    }

    return (
        <nav class="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul class="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button onClick={() => handleSwitchPage()} className={cx("bg-gray-200", styles.itemList)}>
                        <HomeSvg />
                        <span class="text-gray-900">{t('shared.home')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <AnnouncementSvg />
                        <span>{t('shared.announcements')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <UserSvg />
                        <span>{t('shared.account')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <ChartSvg />
                        <span>{t('shared.evaluate')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <PublicationSvg />
                        <span>{t('shared.publication')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <CoursesSvg />
                        <span>{t('shared.courses')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <SettingSvg />
                        <span>{t('shared.setting')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleLogout()} class={cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)}>
                        <LogoutSvg />
                        <span>{t('shared.logout')}</span>
                    </button>
                </li>
            </ul>

            <div class="p-2 flex items-center border-t-2 border-gray-300 space-x-4">
                <div class="relative inline-flex">
                    <span class="inline-flex bg-red-500 w-2 h-2 absolute right-0 bottom-0 rounded-full ring-2 ring-white transform translate-x-1/3 translate-y-1/3"></span>
                    <img class='w-8 h-8 object-cover rounded-full' alt='User avatar' src='https://images.unsplash.com/photo-1477118476589-bff2c5c4cfbb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=200&q=200' />
                </div>
                <div>
                    <h3 class="font-semibold tracking-wide text-gray-800">
                        Danimai
                </h3>
                    <p class="text-sm text-gray-700">
                        view profile
                </p>
                </div>
            </div>
        </nav>
    )
}

export default memo(Sidebar);
