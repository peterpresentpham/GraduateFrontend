import React, { memo } from "react"
import Header from "../header/Header"
import Sidebar from "./Sidebar"
import Detail from './detail/Detail'
import Publication from "./publication/Publication"
import { useSwitchSelector } from "../../contexts/SwitchContext"
import { ACCOUNT, COURSES, HOME, PUBLICATION } from "../../constants/Common"
import Courses from "./courses/Courses"
import Account from "./account/Account"

const Teacher = () => {
    const currentPage = useSwitchSelector('current');

    const handleDisplayPage = () => {
        if (currentPage == HOME) return <Detail />
        else if (currentPage == PUBLICATION) return <Publication />
        else if (currentPage == COURSES) return <Courses />
        else if (currentPage == ACCOUNT) return <Account />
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
