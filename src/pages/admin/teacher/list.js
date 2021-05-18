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
                <div className="box col-span-5 grid mr-5 mt-5 relative" style={{ display: 'block' }}>
                    
                </div>
            </div>
        </Layout>
    )
}

export default memo(ListTeacher);
