import React, { memo, useState } from "react"
import Header from '../header/Header'
import { AccountSvg, DashboardSvg, LogoutSvg, SettingSvg, ToolSvg } from "../Svg"
import cx from 'classnames'
import * as styles from './Admin.module.css'
import { useTranslation } from "react-i18next"
import { useUserDispatch } from "../../contexts/UserContext"
import { useSwitchDispatch } from "../../contexts/SwitchContext"
import { SwitchEvent, UserEvent } from "../../constants/ContextEvent"
import { navigate } from "gatsby-link"
import { ACCOUNT, HOME, SETTING, TOOL } from "../../constants/Common"

const Admin = () => {
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();
    const switchDispatch = useSwitchDispatch();
    const [style, setStyle] = useState([cx("md:text-blue-900", styles.active), cx("md:text-gray-900 md:opacity-100 hover:opacity-100 md:hover:border-grey-dark", styles.item)])
    const [page, setPage] = useState(HOME);

    const handleSwitch = (page) => {
        switchDispatch({
            'type': SwitchEvent.CHANGE_PAGE,
            'payload': { 'current': page }
        })
        setPage(page);
    }

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        navigate('/app/login');
    }

    return (
        <>
            <Header />
            <div class="font-sans bg-grey-lighter flex flex-col min-h-screen w-full">
                <div class="hidden bg-blue-100 md:block md:bg-gray-200 md:border-b">
                    <div class="container mx-auto px-4">
                        <div class="md:flex">
                            <div class="flex -mb-px mr-8">
                                <button onClick={() => handleSwitch(HOME)} class={page == HOME ? style[0] : style[1]}>
                                    <DashboardSvg color={'rgba(30, 58, 138, var(--tw-text-opacity))'} />
                                    {t('shared.home')}
                                </button>
                            </div>
                            <div class="flex -mb-px mr-8">
                                <button onClick={() => handleSwitch(ACCOUNT)} class={page == ACCOUNT ? style[0] : style[1]}>
                                    <AccountSvg color={'rgba(17, 24, 39, var(--tw-text-opacity))'} />
                                    {t('shared.account')}
                                </button>
                            </div>
                            <div class="flex -mb-px mr-8">
                                <button onClick={() => handleSwitch(TOOL)} class={page == TOOL ? style[0] : style[1]}>
                                    <ToolSvg color={'rgba(17, 24, 39, var(--tw-text-opacity))'} />
                                    {t('shared.tool')}
                                </button>
                            </div>
                            <div class="flex -mb-px mr-8">
                                <button onClick={() => handleSwitch(SETTING)} class={page == SETTING ? style[0] : style[1]}>
                                    <SettingSvg color={'rgba(17, 24, 39, var(--tw-text-opacity))'} />
                                    {t('shared.setting')}
                                </button>
                            </div>
                            <div class="flex -mb-px">
                                <button onClick={() => handleLogout()} class={style[1]}>
                                    <LogoutSvg
                                        color={'rgba(17, 24, 39, var(--tw-text-opacity))'}
                                        className="h-6 w-6 mr-2" />
                                    {t('shared.logout')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default memo(Admin);
