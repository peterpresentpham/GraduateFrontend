import React, { memo } from "react"
import Layout from "../../../components/shared/layout/Layout"
import StudentLeftSidebar from "../../../components/sidebar/admin/StudentLeftSidebar"
import TopSidebar from "../../../components/sidebar/admin/TopSidebar"

const ListStudent = () => {
    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <StudentLeftSidebar />
            </div>
        </Layout>
    )
}

export default memo(ListStudent);
