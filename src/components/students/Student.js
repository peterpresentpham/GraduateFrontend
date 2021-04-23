import React, { memo } from "react"
import { COURSES, HOME } from "../../constants/Common"
import { useSwitchSelector } from "../../contexts/SwitchContext"
import Header from "../header/Header"
import Courses from "./courses/Courses"
import Detail from "./detail/Detail"
import Sidebar from "./Sidebar"

const Student = () => {
    const currentPage = useSwitchSelector('current');

    const handleDisplayPage = () =>{
        if (currentPage == HOME) return <Detail />
        else if (currentPage == COURSES) return <Courses />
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
