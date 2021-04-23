import React, { memo } from "react"
import Header from '../header/Header'
import TopSidebar from "./sidebar/TopSidebar"
import * as styles from './Admin.module.css'
import { useSwitchSelector } from "../../contexts/SwitchContext"
import { ACCOUNT, HOME, SETTING, STUDENT, TEACHER } from "../../constants/Common"
import TeacherAdmin from "./teacher/TeacherAdmin"
import StudentAdmin from "./student/StudentAdmin"
import Home from "./home/Home"
import Account from "./account/Account"
import Setting from "./setting/Setting"

const Admin = () => {
    const currentPage = useSwitchSelector('current');

    const handleDisplayPage = () => {
        if (currentPage == HOME) return <Home />
        else if (currentPage == TEACHER) return <TeacherAdmin />
        else if (currentPage == STUDENT) return <StudentAdmin />
        else if(currentPage == ACCOUNT) return <Account />
        else if(currentPage == SETTING) return <Setting />
    }

    return (
        <>
            <Header />
            <div className="font-sans bg-grey-lighter flex flex-col min-h-screen w-full">
                <TopSidebar />
                {handleDisplayPage()}
            </div>
        </>
    )
}

export default memo(Admin);
