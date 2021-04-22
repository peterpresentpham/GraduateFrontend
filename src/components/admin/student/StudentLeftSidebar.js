import React, { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { HomeSvg } from '../../Svg';

const StudentLeftSidebar = () => {
    const { t } = useTranslation();

    return (
        <nav class="h-screen flex flex-col col-span-1 bg-gray-50">
            <ul class="p-2 space-y-2 flex-1 overflow-auto" style={{ "scrollbarWidth": "thin" }}>
                <li>
                    <button className={'bg-gray-200 flex space-x-2 items-center text-gray-600 p-2 rounded-lg w-full focus:outline-none'}>
                        <HomeSvg />
                        <span class={"text-black"}>{t('shared.home')}</span>
                    </button>
                </li>
            </ul>
        </nav>
    )
}

export default memo(StudentLeftSidebar);
