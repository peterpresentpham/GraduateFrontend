import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { ChartSvg, CoursesSvg, HomeSvg, LogoutSvg, PublicationSvg, SettingSvg } from "../Svg";
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { useUserDispatch } from "../../contexts/UserContext";
import { SwitchEvent, UserEvent } from "../../constants/ContextEvent";
import { navigate } from "gatsby-link";
import { useSwitchDispatch } from "../../contexts/SwitchContext";
import { COURSES, EVALUATE, HOME, PAGE, PUBLICATION, SETTING } from "../../constants/Common";
import { GetItem, SetItem } from "../../Storages/ClientStorage";

const Sidebar = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();
    const switchDispatch = useSwitchDispatch();
    const [style, setStyle] = useState([cx("bg-gray-200", styles.itemList), cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(HOME);

    useEffect(() =>{
        const page = GetItem(PAGE, 'local');
        setPage(page);
    }, [])

    const handleSwitchPage = (page) => {
        SetItem(PAGE, page, 'local');
        switchDispatch({
            'type': SwitchEvent.CHANGE_PAGE,
            'payload': { 'current': page }
        })
        setPage(page);
    }

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        navigate('/app/login')
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button onClick={() => handleSwitchPage(HOME)} className={page == HOME ? style[0] : style[1]}>
                        <HomeSvg />
                        <span className={page == HOME ? "text-black" : ""}>{t('shared.home')}</span>
                    </button>
                </li>
                {/* <li>
                    <button onClick={() => handleSwitchPage(ANNOUNCEMENT)} className={page == ANNOUNCEMENT ? style[0] : style[1]}>
                        <AnnouncementSvg />
                        <span className={page == ANNOUNCEMENT ? "text-black" : ""}>{t('shared.announcements')}</span>
                    </button>
                </li> */}
                {/* <li>
                    <button onClick={() => handleSwitchPage(ACCOUNT)} className={page == ACCOUNT ? style[0] : style[1]}>
                        <UserSvg />
                        <span className={page == ACCOUNT ? "text-black" : ""}>{t('shared.account')}</span>
                    </button>
                </li> */}
                <li>
                    <button onClick={() => handleSwitchPage(PUBLICATION)} className={page == PUBLICATION ? style[0] : style[1]}>
                        <PublicationSvg />
                        <span className={page == PUBLICATION ? "text-black" : ""}>{t('shared.publication')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(COURSES)} className={page == COURSES ? style[0] : style[1]}>
                        <CoursesSvg />
                        <span className={page == COURSES ? "text-black" : ""}>{t('shared.courses')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(EVALUATE)} className={page == EVALUATE ? style[0] : style[1]}>
                        <ChartSvg />
                        <span className={page == EVALUATE ? "text-black" : ""}>{t('shared.evaluate')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(SETTING)} className={page == SETTING ? style[0] : style[1]}>
                        <SettingSvg color={'rgba(75, 85, 99, var(--tw-text-opacity))'} />
                        <span className={page == SETTING ? "text-black" : ""}>{t('shared.setting')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleLogout()} className={style[1]}>
                        <LogoutSvg />
                        <span>{t('shared.logout')}</span>
                    </button>
                </li>
            </ul>

            <div className="p-2 flex items-center border-t-2 border-gray-300 space-x-4">
                <div className="relative inline-flex">
                    <span className="inline-flex bg-red-500 w-2 h-2 absolute right-0 bottom-0 rounded-full ring-2 ring-white transform translate-x-1/3 translate-y-1/3"></span>
                    <img className='w-8 h-8 object-cover rounded-full' alt='User avatar' src='https://images.unsplash.com/photo-1477118476589-bff2c5c4cfbb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=200&q=200' />
                </div>
                <div>
                    <h3 className="font-semibold tracking-wide text-gray-800">
                        Danimai
                </h3>
                    <p className="text-sm text-gray-700">
                        view profile
                </p>
                </div>
            </div>
        </nav>
    )
}

export default memo(Sidebar);
