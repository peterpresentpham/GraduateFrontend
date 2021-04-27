import React, { memo } from "react"
import Sidebar from "../components/sidebar/teacher/Sidebar"
import Detail from './teacher/detail/Detail'
import Publication from "./teacher/publication/Publication"
import { useSwitchDispatch, useSwitchSelector } from "../contexts/SwitchContext"
import { ACCOUNT, COURSES, HOME, PAGE, PUBLICATION } from "../constants/Common"
import Courses from "./teacher/courses/Courses"
import Account from "./teacher/account/Account"
import { SetItem } from "../Storages/ClientStorage"
import { SwitchEvent } from "../constants/ContextEvent"
import Layout from "../components/shared/layout/Layout"

const Teacher = () => {
    const currentPage = useSwitchSelector('current');
    const switchDispatch = useSwitchDispatch();

    const handleDisplayPage = () => {
        if (currentPage == HOME) return <Detail />
        else if (currentPage == PUBLICATION) return <Publication />
        else if (currentPage == COURSES) return <Courses />
        else if (currentPage == ACCOUNT) return <Account />
        else {
            SetItem(PAGE, HOME, 'local')
            switchDispatch({
                'type': SwitchEvent.CHANGE_PAGE,
                'payload': { 'current': HOME }
            })
            return <Detail />
        }
    }

    return (
        <Layout>
            <Sidebar />
            {handleDisplayPage()}
        </Layout>
    )
}

export default memo(Teacher);
