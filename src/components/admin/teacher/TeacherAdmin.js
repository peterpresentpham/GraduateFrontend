import React, { memo, useEffect, useState } from "react"
import { LIST, PUBLICATION, SUB_PAGE } from "../../../constants/Common"
import { GetItem, SetItem } from "../../../Storages/ClientStorage";
import AccuracyPublication from "./AccuracyPublication";
import TeacherLeftSidebar from "./TeacherLeftSidebar"

const TeacherAdmin = () => {
    const [current, setCurrent] = useState(LIST);

    useEffect(() => {
        const page = GetItem(SUB_PAGE, 'local');
        setCurrent(page);
    }, [])

    const handleDisplay = () => {
        if (current == PUBLICATION) return <AccuracyPublication />
        else {
            SetItem(SUB_PAGE, PUBLICATION, 'local');
            setCurrent(PUBLICATION);
            return <AccuracyPublication />
        }
    }

    return (
        <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
            <TeacherLeftSidebar state={[current, setCurrent]} />
            {handleDisplay()}
        </div>
    )
}

export default memo(TeacherAdmin);
