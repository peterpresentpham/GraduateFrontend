import React, { memo } from "react"
import Header from "../header/Header"
import Sidebar from "./Sidebar"
import Detail from './detail/Detail'
import Publication from "./publication/Publication"
import { useSwitchDispatch, useSwitchSelector } from "../../contexts/SwitchContext"
import { ACCOUNT, COURSES, HOME, PAGE, PUBLICATION } from "../../constants/Common"
import Courses from "./courses/Courses"
import Account from "./account/Account"
import { SetItem } from "../../Storages/ClientStorage"
import { SwitchEvent } from "../../constants/ContextEvent"

const Teacher = () => {
    const currentPage = useSwitchSelector('current');
    const switchDispatch = useSwitchDispatch();

    const handleDisplayPage = () => {
        if (currentPage == HOME) return <Detail />
        else if (currentPage == PUBLICATION) return <Publication />
        else if (currentPage == COURSES) return <Courses />
        else if (currentPage == ACCOUNT) return <Account />
        else{
            SetItem(PAGE, HOME, 'local')
            switchDispatch({
                'type': SwitchEvent.CHANGE_PAGE,
                'payload': {'current': HOME}
            })
            return <Detail />
        }
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-white grid grid-cols-6 gap-4">
                <Sidebar />
                {handleDisplayPage()}
            </div>
        </>
    )
}

export default memo(Teacher);
