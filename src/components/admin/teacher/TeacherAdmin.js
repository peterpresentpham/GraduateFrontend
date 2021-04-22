import React, { memo } from "react"
import TeacherLeftSidebar from "./TeacherLeftSidebar"

const TeacherAdmin = () => {
    return (
        <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
            <TeacherLeftSidebar />
        </div>
    )
}

export default memo(TeacherAdmin);
