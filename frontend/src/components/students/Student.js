import React, { memo } from "react"
import Header from "../header/Header"
import Detail from "./Detail/Detail"
import Sidebar from "./Sidebar"

const Student = ({ user }) => {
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

export default memo(Student);
