import React, { memo } from 'react'
import Sidebar from '../../sidebar/teacher/Sidebar'
import Layout from './Layout'

const TeacherLayout = ({ children }) => {
    return (
        <Layout>
            <Sidebar />
            {children}
        </Layout>
    )
}

export default memo(TeacherLayout);
