import React, { memo } from "react"
import { COURSES, HOME, PAGE } from "../../constants/Common"
import { SwitchEvent } from "../../constants/ContextEvent"
import { useSwitchDispatch, useSwitchSelector } from "../../contexts/SwitchContext"
import { SetItem } from "../../Storages/ClientStorage"
import Header from "../header/Header"
import Courses from "./courses/Courses"
import Detail from "./detail/Detail"
import Sidebar from "./Sidebar"

const Student = () => {
    const currentPage = useSwitchSelector('current');
    const switchDispatch = useSwitchDispatch();

    const handleDisplayPage = () => {
        if (currentPage == HOME) return <Detail />
        else if (currentPage == COURSES) return <Courses />
        else {
            SetItem(PAGE, HOME, 'local');
            switchDispatch({
                'type': SwitchEvent.CHANGE_PAGE,
                'payload': { 'current': HOME }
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

export default memo(Student);
