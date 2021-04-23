import React, { memo } from "react"
import { HOME } from "../../constants/Common"
import { useSwitchSelector } from "../../contexts/SwitchContext"
import Header from "../header/Header"
import Detail from "./detail/Detail"
import Sidebar from "./Sidebar"

const Student = () => {
    const currentPage = useSwitchSelector('current');

    return (
        <>
            <Header />
            <div className="min-h-screen bg-white grid grid-cols-6 gap-4">
                <Sidebar />
                {currentPage == HOME && <Detail />}
            </div>
        </>
    )
}

export default memo(Student);
