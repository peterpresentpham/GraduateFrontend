import React, { memo, useEffect, useState } from "react"
import { CoursesSvg, HomeSvg, SettingSvg } from "../../Svg";
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { navigate } from "gatsby-link";
import { COURSES, EVALUATE, HOME, SETTING } from "../../../constants/Common";
import { formatMessage } from "devextreme/localization";
import LogoutButton from "../../user/LogoutButton";

const Sidebar = ({ active = HOME }) => {
    const style1 = cx("bg-red-700 font-bold", styles.itemList);
    const style2 = cx("hover:text-red-900 hover:bg-gray-200", styles.itemList);
    const [page, setPage] = useState(null);

    useEffect(() =>{
        setPage(active);
    }, [active])

    const handleSwitchPage = (_page) => {
        if (_page == HOME) navigate('/student/home');
        else if (_page == COURSES) navigate('/student/courses');
        else if (_page == EVALUATE) navigate('/student/evaluate');
        else if (_page == SETTING) navigate('/student/setting');
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button onClick={() => handleSwitchPage(HOME)} className={page == HOME || page == null ? style1 : style2}>
                        <HomeSvg color={page == HOME || page == null ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == HOME || page == null ? "text-white" : ""}>{formatMessage('homepage')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(COURSES)} className={page == COURSES ? style1 : style2}>
                        <CoursesSvg color={page == COURSES ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == COURSES ? "text-white" : ""}>{formatMessage('course')}</span>
                    </button>
                </li>
                <li>
                    <button onClick={() => handleSwitchPage(SETTING)} className={page == SETTING ? style1 : style2}>
                        <SettingSvg color={page == SETTING ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == SETTING ? "text-white" : ""}>{formatMessage('setting')}</span>
                    </button>
                </li>
                <li>
                    <LogoutButton
                        text={formatMessage('logout')}
                        className={style2}
                    />
                </li>
            </ul>
        </nav>
    )
}

export default memo(Sidebar);
