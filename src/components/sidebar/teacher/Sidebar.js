import React, { memo, useEffect, useState } from "react"
import cx from 'classnames';
import * as styles from './Sidebar.module.css';
import { navigate } from "gatsby-link";
import { formatMessage } from 'devextreme/localization';
import { ANNOUNCEMENT, COURSES, EVALUATE, HOME, PUBLICATION, SETTING } from "../../../constants/Common";
import { AnnouncementSvg, ChartSvg, CoursesSvg, HomeSvg, PublicationSvg, SettingSvg } from "../../Svg";
import LogoutButton from "../../user/LogoutButton";

const liElement = [{
    icon: HomeSvg,
    name: HOME,
    text: 'homepage'
}, {
    icon: PublicationSvg,
    name: PUBLICATION,
    text: 'publication'
}, {
    icon: CoursesSvg,
    name: COURSES,
    text: 'courses'
}, {
    icon: ChartSvg,
    name: EVALUATE,
    text: 'evaluate'
}, {
    icon: AnnouncementSvg,
    name: ANNOUNCEMENT,
    text: 'announcements'
}, {
    icon: SettingSvg,
    name: SETTING,
    text: 'setting'
}]

const Sidebar = ({ active = HOME }) => {
    const style1 = cx("bg-red-700 font-bold", styles.itemList);
    const style2 = cx("hover:text-red-900 hover:bg-gray-200", styles.itemList);
    const [page, setPage] = useState(null);

    useEffect(() => {
        setPage(active);
    }, [active])

    const handleSwitchPage = (agr) => {
        if (agr === HOME) navigate('/teacher/home');
        else if (agr === PUBLICATION) navigate('/teacher/publication');
        else if (agr === ANNOUNCEMENT) navigate('/teacher/announcements');
        else if (agr === COURSES) navigate('/teacher/courses');
        else if (agr === EVALUATE) navigate('/teacher/evaluate');
        else if (agr === SETTING) navigate('/teacher/setting');
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                {liElement.map((element, index) => {
                    const Icon = element['icon'];
                    return (
                        <li>
                            <button onClick={() => handleSwitchPage(element['name'])} className={page === element['name'] ? style1 : style2}>
                                <Icon color={page === element['name'] ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                                <span className={page === element['name'] ? "text-white" : ""}>{formatMessage(element['text'])}</span>
                            </button>
                        </li>
                    )
                })}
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
