import React, { memo } from "react"
import Header from "../header/Header"
import Sidebar from "./Sidebar"
import Detail from './Detail'

const Teacher = () => {
    return (
        <>
            <Header />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <Sidebar />
                <Detail />
            </div>
        </>
    )
}

export default memo(Teacher);
