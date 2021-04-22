import React, { memo, useState } from 'react'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'
import { HomeSvg, ListSvg, PublicationSvg } from '../../Svg';
import * as styles from '../sidebar/TopSidebar.module.css';

const StudentLeftSidebar = () => {
    const { t } = useTranslation();
    const [style, setStyle] = useState([cx("bg-gray-200", styles.itemList), cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)]);

    return (
        <nav class="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul class="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={style[0]}>
                        <HomeSvg />
                        <span class={"text-black"}>{t('shared.home')}</span>
                    </button>
                </li>
                <li>
                    <button className={style[1]}>
                        <ListSvg />
                        <span class={"text-black"}>{t('user.teacher.info')}</span>
                    </button>
                </li>
                <li>
                    <button className={style[1]}>
                        <PublicationSvg />
                        <span class={"text-black"}>{t('user.teacher.publication.title')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(StudentLeftSidebar);
