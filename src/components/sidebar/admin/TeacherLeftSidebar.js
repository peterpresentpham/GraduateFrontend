import React, { memo, useState } from 'react'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'
import { ListSvg, PublicationSvg } from '../../Svg';
import * as styles from './TopSidebar.module.css';
import { ADMIN_PUBLICATION, PAGE, PUBLICATION_LIST, TEACHER_LIST } from '../../../constants/Common';
import { GetItem, SetItem } from '../../../Storages/ClientStorage';
import { navigate } from 'gatsby-link';

const TeacherLeftSidebar = () => {
    const { t } = useTranslation();
    const [style, setStyle] = useState([cx("bg-red-700 font-bold", styles.itemList), cx("hover:text-red-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(GetItem(PAGE, 'local'));

    const handleSwitchPage = (page) => {
        setPage(page);
        SetItem(PAGE, page, 'local');
        if (page == TEACHER_LIST) navigate('/admin/teacher/list');
        else if(page == PUBLICATION_LIST) navigate('/admin/teacher/publicationList');
        else if (page == ADMIN_PUBLICATION) navigate('/admin/teacher/publication');
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={page == TEACHER_LIST ? style[0] : style[1]} onClick={() => handleSwitchPage(TEACHER_LIST)}>
                        <ListSvg color={page == TEACHER_LIST ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == TEACHER_LIST ? "text-white" : ""}>{t('user.teacher.info')}</span>
                    </button>
                </li>
                <li>
                    <button className={page == PUBLICATION_LIST ? style[0] : style[1]} onClick={() => handleSwitchPage(PUBLICATION_LIST)}>
                        <PublicationSvg color={page == PUBLICATION_LIST ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == PUBLICATION_LIST ? "text-white" : ""}>{t('user.teacher.publication.title1')}</span>
                    </button>
                </li>
                <li>
                    <button className={page == ADMIN_PUBLICATION ? style[0] : style[1]} onClick={() => handleSwitchPage(ADMIN_PUBLICATION)}>
                        <PublicationSvg color={page == ADMIN_PUBLICATION ? "rgba(255, 255, 255, var(--tw-text-opacity))" : 'black'} />
                        <span className={page == ADMIN_PUBLICATION ? "text-white" : ""}>{t('user.teacher.publication.title')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(TeacherLeftSidebar);
