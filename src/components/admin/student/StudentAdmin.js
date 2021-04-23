import React, { memo } from "react"
import StudentLeftSidebar from "./StudentLeftSidebar"

const StudentAdmin = () => {
    return (
        <div className="min-h-screen bg-white grid grid-cols-6 gap-4">
            <StudentLeftSidebar />
        </div>
    )
}

export default memo(StudentAdmin);
