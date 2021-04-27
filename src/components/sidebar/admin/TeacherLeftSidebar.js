import React, { memo, useState } from 'react'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'
import { ListSvg, PublicationSvg } from '../../Svg';
import * as styles from './TopSidebar.module.css';
import { LIST, PAGE, PUBLICATION } from '../../../constants/Common';
import { SetItem } from '../../../Storages/ClientStorage';
import { navigate } from 'gatsby-link';

const TeacherLeftSidebar = () => {
    const { t } = useTranslation();
    const [style, setStyle] = useState([cx("bg-gray-200", styles.itemList), cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)]);
    const [page, setPage] = useState(PUBLICATION);

    const handleSwitchPage = (page) => {
        SetItem(PAGE, page, 'local');
        if (page == PUBLICATION) navigate('/admin/teacher/publication');
        setPage(page);
    }

    return (
        <nav className="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul className="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={page == LIST ? style[0] : style[1]} onClick={() => handleSwitchPage(LIST)}>
                        <ListSvg />
                        <span className={"text-black"}>{t('user.teacher.info')}</span>
                    </button>
                </li>
                <li>
                    <button className={page == PUBLICATION ? style[0] : style[1]} onClick={() => handleSwitchPage(PUBLICATION)}>
                        <PublicationSvg />
                        <span className={"text-black"}>{t('user.teacher.publication.title')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(TeacherLeftSidebar);
