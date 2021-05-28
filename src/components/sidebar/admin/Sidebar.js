import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import {
    AnnouncementSvg, ChartSvg, CoursesSvg, DashboardSvg, ListSvg,
    PublicationSvg, SettingSvg, StudentSvg, TeacherSvg
} from "../../Svg";
import * as styles from './Sidebar.module.css';
import cx from 'classnames';
import LogoutButton from "../../user/LogoutButton";
import { GetItem, SetItem } from "../../../Storages/ClientStorage";
import {
    ANNOUNCEMENT, COURSE, EVALUATE, HOME, PAGE, PUBLICATION_LIST,
    SETTING, STUDENT_LIST, TEACHER_LIST
} from "../../../constants/Common";
import { navigate } from "gatsby-link";

const color1 = 'rgba(185, 28, 28, var(--tw-text-opacity))';
const color2 = 'rgba(17, 24, 39, var(--tw-text-opacity))';

const style1 = cx("bg-red-700 font-bold", styles.itemList);
const style2 = cx("hover:text-red-900 hover:bg-gray-200", styles.itemList);

const Sidebar = () => {
    const { t } = useTranslation();
    const [page, setPage] = useState(null);

    useEffect(() => {
        setPage(GetItem(PAGE, 'local'));
    }, [])

    const handleSwitch = (page) => {
        setPage(page);
        SetItem(PAGE, page, 'local');
        if (page === HOME) navigate('/admin/dashboard');
        else if (page === TEACHER_LIST) navigate('/admin/teacher/list');
        else if (page === EVALUATE) navigate('/admin/teacher/evaluate');
        else if (page === PUBLICATION_LIST) navigate('/admin/teacher/publication-list');
        else if (page === STUDENT_LIST) navigate('/admin/student/list');
        else if (page === COURSE) navigate('/admin/student/course');
        else if (page === ANNOUNCEMENT) navigate('/admin/teacher/announcements');
        else if (page === SETTING) navigate('/admin/setting');
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <div className="group block relative">
                <div className={style2} onClick={() => PUBLICATION_LIST(HOME)}>
                    <DashboardSvg color={color1} />
                    <span className="mr-1">{t('homepage')}</span>
                </div>
            </div>
            <div className="group block relative">
                <div className={cx(styles.buttonDisplay, style2)}>
                    <TeacherSvg color={color1} />
                    <span className="mr-1">{t('teacher')}</span>
                    <ul className={cx(styles.ulist, 'group-hover:block')}>
                        <li className="">
                            <div className={styles.subItem} onClick={() => handleSwitch(TEACHER_LIST)}>
                                <ListSvg color={color1} />
                                {t('teacherInfo')}
                            </div>
                        </li>
                        <li className="">
                            <div className={styles.subItem} onClick={() => handleSwitch(EVALUATE)}>
                                <ChartSvg color={color1} />
                                {t('evaluate')}
                            </div>
                        </li>
                        <li className="">
                            <div className={styles.subItem} onClick={() => handleSwitch(PUBLICATION_LIST)}>
                                <PublicationSvg color={color1} />
                                {t('publicationList')}
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="group block relative">
                <div className={cx(styles.buttonDisplay, style2)}>
                    <StudentSvg color={color1} />
                    <span className="mr-1">{t('student')}</span>
                    <ul className={cx(styles.ulist, 'group-hover:block')}>
                        <li className="">
                            <div className={styles.subItem} onClick={() => handleSwitch(STUDENT_LIST)}>
                                <ListSvg color={color1} />
                                {t('aboutStudent')}
                            </div>
                        </li>
                        <li className="">
                            <div className={styles.subItem} onClick={() => handleSwitch(COURSE)}>
                                <CoursesSvg color={color1} />
                                {t('course')}
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="group block relative" onClick={() => handleSwitch(ANNOUNCEMENT)}>
                <div className={style2}>
                    <AnnouncementSvg color={color1} />
                    <span className="mr-1">{t('announcements')}</span>
                </div>
            </div>
            <div className="group block relative" onClick={() => handleSwitch(SETTING)}>
                <div className={style2}>
                    <SettingSvg color={color1} />
                    <span className="mr-1">{t('setting')}</span>
                </div>
            </div>
            <div className="group block relative">
                <div className="flex -mb-px">
                    <LogoutButton
                        colorIcon={'rgba(17, 24, 39, var(--tw-text-opacity))'}
                        classNameIcon="h-6 w-6 mr-2"
                        text={t('logout')}
                        className={style2}
                    />
                </div>
            </div>
        </nav>
    )
}

export default memo(Sidebar);
