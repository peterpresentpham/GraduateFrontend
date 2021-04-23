import React, { memo, useState } from 'react'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'
import { HomeSvg, ListSvg, PublicationSvg } from '../../Svg';
import * as styles from '../sidebar/TopSidebar.module.css';
import { HOME, LIST, PUBLICATION } from '../../../constants/Common';

const StudentLeftSidebar = ({ state }) => {
    const { t } = useTranslation();
    const [current, setCurrent] = state;
    const [style, setStyle] = useState([cx("bg-gray-200", styles.itemList), cx("hover:text-gray-900 hover:bg-gray-200", styles.itemList)]);

    const handleSwitchSubpage = (page) => {
        setCurrent(page);
    }

    return (
        <nav class="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul class="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={current == HOME ? style[0] : style[1]} onClick={() => handleSwitchSubpage(HOME)}>
                        <HomeSvg />
                        <span class={"text-black"}>{t('shared.home')}</span>
                    </button>
                </li>
                <li>
                    <button className={current == LIST ? style[0] : style[1]} onClick={() => handleSwitchSubpage(LIST)}>
                        <ListSvg />
                        <span class={"text-black"}>{t('user.teacher.info')}</span>
                    </button>
                </li>
                <li>
                    <button className={current == PUBLICATION ? style[0] : style[1]} onClick={() => handleSwitchSubpage(PUBLICATION)}>
                        <PublicationSvg />
                        <span class={"text-black"}>{t('user.teacher.publication.title')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(StudentLeftSidebar);
