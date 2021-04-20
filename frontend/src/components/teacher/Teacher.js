import React, { memo } from "react"
import Header from "../header/Header"
import Sidebar from "./Sidebar"
import Detail from './detail/Detail'
import Publication from "./publication/Publication"
import { useSwitchSelector } from "../../contexts/SwitchContext"
import { HOME, PUBLICATION } from "../../constants/Common"

const Teacher = () => {
    const currentPage = useSwitchSelector('current');

    const handleDisplayPage = () =>{
        if(currentPage == HOME) return <Detail />
        else if(currentPage == PUBLICATION) return <Publication />
    }

    return (
        <>
            <Header />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <Sidebar />
                {handleDisplayPage()}
            </div>
        </>
    )
}

export default memo(Teacher);
