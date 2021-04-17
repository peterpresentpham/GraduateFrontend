import React, { memo } from "react"
import Header from "../header/Header"
import Sidebar from "./Sidebar"
import Detail from './Detail'
import { useSwitchSelector } from "../../contexts/SwitchContext"
import { HOME } from "../../constants/Common"

const Teacher = () => {
    const currentPage = useSwitchSelector('current');

    return (
        <>
            <Header />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <Sidebar />
                {currentPage == HOME && <Detail />}
            </div>
        </>
    )
}

export default memo(Teacher);
