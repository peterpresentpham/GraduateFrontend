import React, { memo, useState } from "react"
import { HOME, PUBLICATION } from "../../../constants/Common"
import AccuracyPublication from "./AccuracyPublication";
import TeacherLeftSidebar from "./TeacherLeftSidebar"

const TeacherAdmin = () => {
    const [current, setCurrent] = useState(HOME);

    const handleDisplay = () => {
        if (current == PUBLICATION) return <AccuracyPublication />
    }

    return (
        <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
            <TeacherLeftSidebar state={[current, setCurrent]} />
            {handleDisplay()}
        </div>
    )
}

export default memo(TeacherAdmin);
