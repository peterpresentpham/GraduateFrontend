import React, { memo } from 'react'
import TopSidebar from '../../sidebar/admin/TopSidebar';
import Layout from './Layout'

const AdminLayout = ({ children }) => {
    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            {children}
        </Layout>
    )
}

export default memo(AdminLayout);
