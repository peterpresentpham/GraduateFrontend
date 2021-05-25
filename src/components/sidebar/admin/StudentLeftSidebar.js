import React, { memo, useEffect, useState } from 'react'
import cx from 'classnames'
import { CoursesSvg, ListSvg } from '../../Svg';
import * as styles from './TopSidebar.module.css';
import { GetItem, SetItem } from '../../../Storages/ClientStorage';
import { COURSE, PAGE, STUDENT_LIST } from '../../../constants/Common';
import { navigate } from 'gatsby-link';
import { formatMessage } from 'devextreme/localization';

const StudentLeftSidebar = () => {
    const [style, setStyle] = useState([cx("bg-red-700 font-bold", styles.itemList), cx("hover:text-red-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(null);

    useEffect(() =>{
        setPage(GetItem(PAGE, 'local'));
    }, [])

    const handleSwitchPage = (page) => {
        setPage(page);
        SetItem(PAGE, page, 'local');
        if (page == STUDENT_LIST) navigate('/admin/student/list');
        else if (page == COURSE) navigate('/admin/student/course');
    }

    return (
        <nav class="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul class="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={page == STUDENT_LIST ? style[0] : style[1]} onClick={() => handleSwitchPage(STUDENT_LIST)}>
                        <ListSvg color={page == STUDENT_LIST ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == STUDENT_LIST ? "text-white" : ""}>{formatMessage('aboutStudent')}</span>
                    </button>
                </li>
                <li>
                    <button className={page == COURSE ? style[0] : style[1]} onClick={() => handleSwitchPage(COURSE)}>
                        <CoursesSvg color={page == COURSE ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == COURSE ? "text-white" : ""}>{formatMessage('course')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(StudentLeftSidebar);
