import React, { memo, useState } from "react"
import { useTranslation } from "react-i18next";
import { ChartSvg, CoursesSvg, HomeSvg, LogoutSvg, SettingSvg } from "../../Svg";
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { useUserDispatch } from "../../../contexts/UserContext";
import { UserEvent } from "../../../constants/ContextEvent";
import { navigate } from "gatsby-link";
import { COURSES, EVALUATE, HOME, SETTING, PAGE } from "../../../constants/Common";
import { GetItem, SetItem } from "../../../Storages/ClientStorage";

const Sidebar = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();
    const [style, setStyle] = useState([cx("bg-red-700 font-bold", styles.itemList), cx("hover:text-red-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(GetItem(PAGE, 'local'));

    const handleSwitchPage = (agr) => {
        setPage(agr);
        SetItem(PAGE, agr, 'local');
        if (agr == HOME) navigate('/student/home');
        else if (agr == COURSES) navigate('/student/courses');
        else if (arg == EVALUATE) navigate('/student/evaluate');
        else if (arg == SETTING) navigate('/student/setting');
    }

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        SetItem(PAGE, HOME, 'local');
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
                    <button onClick={() => handleSwitchPage(COURSES)} className={page == COURSES ? style[0] : style[1]}>
                        <CoursesSvg color={page == COURSES ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == COURSES ? "text-white" : ""}>{t('user.student.class')}</span>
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
