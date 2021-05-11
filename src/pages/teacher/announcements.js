import React, { memo } from "react"
import TeacherLayout from "../../components/shared/layout/TeacherLayout";

const Announcements = () => {
    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>

            </div>
        </TeacherLayout>
    )
}

export default memo(Announcements);
