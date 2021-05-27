import React, { memo } from 'react'
import Sidebar from '../../sidebar/student/Sidebar'
import Layout from './Layout'

const StudentLayout = ({ children }) => {
    return (
            <Layout>
                <Sidebar />
                {children}
            </Layout>
    )
}

export default memo(StudentLayout);
