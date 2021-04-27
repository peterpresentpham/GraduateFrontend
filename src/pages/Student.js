import React, { memo } from "react"
import { COURSES, HOME, PAGE } from "../constants/Common"
import { SwitchEvent } from "../constants/ContextEvent"
import { useSwitchDispatch, useSwitchSelector } from "../contexts/SwitchContext"
import { SetItem } from "../Storages/ClientStorage"
import Layout from "../components/shared/layout/Layout"
import Courses from "./student/courses/Courses"
import Detail from "./student/detail/Detail"
import Sidebar from "../components/sidebar/student/Sidebar"

const Student = () => {
    const currentPage = useSwitchSelector('current');
    const switchDispatch = useSwitchDispatch();

    // const handleDisplayPage = () => {
    //     if (currentPage == HOME) return <Detail />
    //     else if (currentPage == COURSES) return <Courses />
    //     else {
    //         SetItem(PAGE, HOME, 'local');
    //         switchDispatch({
    //             'type': SwitchEvent.CHANGE_PAGE,
    //             'payload': { 'current': HOME }
    //         })
    //         return <Detail />
    //     }
    // }

    return (
        <Layout>
            <Sidebar />
        </Layout>
    )
}

export default memo(Student);
