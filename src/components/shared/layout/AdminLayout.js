import React, { memo } from 'react'
import Sidebar from '../../sidebar/admin/Sidebar';
import Layout from './Layout';
import cx from 'classnames';

const AdminLayout = ({ children, className }) => {
    return (
        <Layout>
            <Sidebar />
            <div className={cx('col-span-5 grid gap-2 mx-5 my-5 bg-white', className)} style={{ display: 'block' }}>
                {children}
            </div>
        </Layout>
    )
}

export default memo(AdminLayout);
