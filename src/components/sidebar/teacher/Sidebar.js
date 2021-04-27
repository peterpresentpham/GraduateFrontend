import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { ChartSvg, CoursesSvg, HomeSvg, LogoutSvg, PublicationSvg, SettingSvg } from "../../Svg";
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { useUserDispatch } from "../../../contexts/UserContext";
import { SwitchEvent, UserEvent } from "../../../constants/ContextEvent";
import { navigate } from "gatsby-link";
import { useSwitchDispatch } from "../../../contexts/SwitchContext";
import { COURSES, EVALUATE, HOME, PAGE, PUBLICATION, SETTING } from "../../../constants/Common";
import { GetItem, SetItem } from "../../../Storages/ClientStorage";

const Sidebar = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();
    const switchDispatch = useSwitchDispatch();
    const [style, setStyle] = useState([cx("bg-red-700 font-bold", styles.itemList), cx("hover:text-red-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(HOME);

    useEffect(() => {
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
        navigate('/login')
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button onClick={() => handleSwitchPage(HOME)} className={page == HOME ? style[0] : style[1]}>
                        <HomeSvg color={page == HOME ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == HOME ? "text-white" : ""}>{t('shared.home')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(PUBLICATION)} className={page == PUBLICATION ? style[0] : style[1]}>
                        <PublicationSvg color={page == PUBLICATION ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == PUBLICATION ? "text-white" : ""}>{t('shared.publication')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(COURSES)} className={page == COURSES ? style[0] : style[1]}>
                        <CoursesSvg color={page == COURSES ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == COURSES ? "text-white" : ""}>{t('shared.courses')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(EVALUATE)} className={page == EVALUATE ? style[0] : style[1]}>
                        <ChartSvg color={page == EVALUATE ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == EVALUATE ? "text-white" : ""}>{t('shared.evaluate')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(SETTING)} className={page == SETTING ? style[0] : style[1]}>
                        <SettingSvg color={page == SETTING ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == SETTING ? "text-white" : ""}>{t('shared.setting')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleLogout()} className={style[1]}>
                        <LogoutSvg />
                        <span>{t('shared.logout')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(Sidebar);
