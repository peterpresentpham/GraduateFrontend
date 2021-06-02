import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import Layout from "../../components/shared/layout/Layout";
import { AnnouncementSvg, ChartSvg, CoursesSvg, ListSvg, PublicationSvg, SettingSvg } from "../../components/Svg";
import LogoutButton from "../../components/user/LogoutButton";
import * as styles from './admin.module.css';
import cx from 'classnames';
import { ANNOUNCEMENT, COURSE, EVALUATE, PAGE, PUBLICATION_LIST, 
    SETTING, STUDENT_LIST, TEACHER_LIST } from "../../constants/Common";
import { SetItem } from "../../Storages/ClientStorage";
import { navigate } from "gatsby-link";

const color1 = 'rgba(239, 68, 68, var(--tw-bg-opacity))';

const Dashboard = () => {
    const { t } = useTranslation();

    const handleSwitch = (page) => {
        SetItem(PAGE, page, 'local');
        if (page === TEACHER_LIST) navigate('/admin/teacher/list');
        else if (page === EVALUATE) navigate('/admin/teacher/evaluate');
        else if (page === PUBLICATION_LIST) navigate('/admin/teacher/publication-list');
        else if (page === STUDENT_LIST) navigate('/admin/student/list');
        else if (page === COURSE) navigate('/admin/course');
        else if (page === ANNOUNCEMENT) navigate('/admin/announcements');
        else if (page === SETTING) navigate('/admin/setting');
    }

    return (
        <Layout className="my-5 grid-cols-8 grid-rows-3 gap-6 container">
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(EVALUATE)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <ChartSvg size="70" color={color1} />
                        <h1 className={styles.subheading}>{t('evaluate')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(TEACHER_LIST)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <ListSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('teacherInfo')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(PUBLICATION_LIST)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <PublicationSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('publicationList')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(STUDENT_LIST)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <ListSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('aboutStudent')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(COURSE)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <CoursesSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('course')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(ANNOUNCEMENT)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <AnnouncementSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('announcements')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}
                onClick={() => handleSwitch(SETTING)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <SettingSvg color={color1} size="70" />
                        <h1 className={styles.subheading}>{t('setting')}</h1>
                    </div>
                </div>
            </div>
            <div className={cx("row-span-1 col-span-2", styles.sectionContainer)}>
                <div className={styles.section}>
                    <div className={styles.subsection}>
                        <LogoutButton
                            colorIcon={color1}
                            textClass={styles.subheading}
                            size="70"
                        />
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default memo(Dashboard);
