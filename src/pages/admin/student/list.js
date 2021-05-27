import React, { memo } from "react"
import AdminLayout from "../../../components/shared/layout/AdminLayout"
import StudentLeftSidebar from "../../../components/sidebar/admin/StudentLeftSidebar"

const ListStudent = () => {
    return (
        <AdminLayout>
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <StudentLeftSidebar />
            </div>
        </AdminLayout>
    )
}

export default memo(ListStudent);
