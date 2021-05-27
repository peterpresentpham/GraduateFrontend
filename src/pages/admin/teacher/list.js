import React, { memo } from "react"
import AdminLayout from "../../../components/shared/layout/AdminLayout";
import TeacherLeftSidebar from "../../../components/sidebar/admin/TeacherLeftSidebar";

const ListTeacher = () => {
    return (
        <AdminLayout>
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="box col-span-5 grid mr-5 mt-5 relative" style={{ display: 'block' }}>

                </div>
            </div>
        </AdminLayout>
    )
}

export default memo(ListTeacher);
