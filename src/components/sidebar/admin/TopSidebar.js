import React, { memo, useState } from "react"
import { AccountSvg, DashboardSvg, LogoutSvg, SettingSvg, TeacherSvg, StudentSvg } from "../../Svg"
import cx from 'classnames'
import { useUserDispatch } from "../../../contexts/UserContext"
import { UserEvent } from "../../../constants/ContextEvent"
import { navigate } from "gatsby-link"
import { ACCOUNT, HOME, SETTING, TEACHER, STUDENT, PAGE } from "../../../constants/Common"
import * as styles from './TopSidebar.module.css'
import { GetItem, SetItem } from "../../../Storages/ClientStorage"
import { formatMessage } from "devextreme/localization"

const TopSidebar = () => {
    const userDispatch = useUserDispatch();
    const [style, setStyle] = useState([cx("md:text-red-700", styles.active), cx("md:text-gray-900 md:opacity-100 hover:opacity-100 md:hover:border-red-700 md:hover:text-red-700", styles.item)])
    const [color, setColor] = useState(['rgba(185, 28, 28, var(--tw-text-opacity))', 'rgba(17, 24, 39, var(--tw-text-opacity))'])
    const [page, setPage] = useState(GetItem(PAGE, 'local'));

    const handleSwitch = (page) => {
        setPage(page);
        SetItem(PAGE, page, 'local');
        if (page === HOME) navigate('/admin/dashboard');
        else if (page === TEACHER) navigate('/admin/teacher/list');
        else if (page === STUDENT) navigate('/admin/student/list');
    }

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        SetItem(PAGE, HOME, 'local');
        navigate('/login');
    }

    return (
        <div className="hidden bg-blue-100 md:block md:bg-gray-200 md:border-b">
            <div className="container mx-auto px-4">
                <div className="md:flex">
                    <div className="flex -mb-px mr-8">
                        <button onClick={() => handleSwitch(HOME)} className={page == HOME ? style[0] : style[1]}>
                            <DashboardSvg color={page == HOME ? color[0] : color[1]} />
                            {formatMessage('homepage')}
                        </button>
                    </div>
                    <div className="flex -mb-px mr-8">
                        <button onClick={() => handleSwitch(TEACHER)} className={page == TEACHER ? style[0] : style[1]}>
                            <TeacherSvg color={page == TEACHER ? color[0] : color[1]} />
                            {formatMessage('teacher')}
                        </button>
                    </div>
                    <div className="flex -mb-px mr-8">
                        <button onClick={() => handleSwitch(STUDENT)} className={page == STUDENT ? style[0] : style[1]}>
                            <StudentSvg color={page == STUDENT ? color[0] : color[1]} />
                            {formatMessage('student')}
                        </button>
                    </div>
                    <div className="flex -mb-px mr-8">
                        <button onClick={() => handleSwitch(ACCOUNT)} className={page == ACCOUNT ? style[0] : style[1]}>
                            <AccountSvg color={page == ACCOUNT ? color[0] : color[1]} />
                            {formatMessage('account')}
                        </button>
                    </div>
                    <div className="flex -mb-px mr-8">
                        <button onClick={() => handleSwitch(SETTING)} className={page == SETTING ? style[0] : style[1]}>
                            <SettingSvg color={page == SETTING ? color[0] : color[1]} />
                            {formatMessage('setting')}
                        </button>
                    </div>
                    <div className="flex -mb-px">
                        <button onClick={() => handleLogout()} className={style[1]}>
                            <LogoutSvg
                                color={'rgba(17, 24, 39, var(--tw-text-opacity))'}
                                className="h-6 w-6 mr-2" />
                            {formatMessage('logout')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(TopSidebar);
