import React, { memo } from "react"
import Layout from "../../../components/shared/layout/Layout";
import TeacherLeftSidebar from "../../../components/sidebar/admin/TeacherLeftSidebar";
import TopSidebar from "../../../components/sidebar/admin/TopSidebar";

const ListTeacher = () => {
    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
            </div>
        </Layout>
    )
}

export default memo(ListTeacher);
