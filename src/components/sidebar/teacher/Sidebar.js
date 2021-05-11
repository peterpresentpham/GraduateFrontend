import React, { memo, useState } from "react"
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { useUserDispatch } from "../../../contexts/UserContext";
import { UserEvent } from "../../../constants/ContextEvent";
import { navigate } from "gatsby-link";
import { formatMessage } from 'devextreme/localization';
import { GetItem, SetItem } from "../../../Storages/ClientStorage";
import { ANNOUNCEMENT, COURSES, EVALUATE, HOME, PAGE, PUBLICATION, SETTING } from "../../../constants/Common";
import { AnnouncementSvg, ChartSvg, CoursesSvg, HomeSvg, LogoutSvg, PublicationSvg, SettingSvg } from "../../Svg";

const Sidebar = () => {
    const userDispatch = useUserDispatch();
    const [style, setStyle] = useState([cx("bg-red-700 font-bold", styles.itemList), cx("hover:text-red-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(GetItem(PAGE, 'local'));

    const handleSwitchPage = (agr) => {
        setPage(agr);
        SetItem(PAGE, agr, 'local');
        if (agr == HOME) navigate('/teacher/home');
        else if (agr == PUBLICATION) navigate('/teacher/publication');
        else if(agr == ANNOUNCEMENT) navigate('/teacher/announcements');
        else if (agr == COURSES) navigate('/teacher/courses');
        else if (agr == EVALUATE) navigate('/teacher/evaluate');
        else if (agr == SETTING) navigate('/teacher/setting');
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
                        <span className={page == HOME ? "text-white" : ""}>{formatMessage('homepage')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(PUBLICATION)} className={page == PUBLICATION ? style[0] : style[1]}>
                        <PublicationSvg color={page == PUBLICATION ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == PUBLICATION ? "text-white" : ""}>{formatMessage('publication')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(ANNOUNCEMENT)} className={page == ANNOUNCEMENT ? style[0] : style[1]}>
                        <AnnouncementSvg color={page == ANNOUNCEMENT ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == ANNOUNCEMENT ? "text-white" : ""}>{formatMessage('announcements')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(COURSES)} className={page == COURSES ? style[0] : style[1]}>
                        <CoursesSvg color={page == COURSES ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == COURSES ? "text-white" : ""}>{formatMessage('courses')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(EVALUATE)} className={page == EVALUATE ? style[0] : style[1]}>
                        <ChartSvg color={page == EVALUATE ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == EVALUATE ? "text-white" : ""}>{formatMessage('evaluate')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(SETTING)} className={page == SETTING ? style[0] : style[1]}>
                        <SettingSvg color={page == SETTING ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == SETTING ? "text-white" : ""}>{formatMessage('setting')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleLogout()} className={style[1]}>
                        <LogoutSvg />
                        <span>{formatMessage('logout')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(Sidebar);
