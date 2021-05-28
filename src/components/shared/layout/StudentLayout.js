import React, { memo } from 'react'
import Sidebar from '../../sidebar/student/Sidebar'
import Layout from './Layout'
import cx from 'classnames'

const StudentLayout = ({ children, className }) => {
    return (
        <Layout>
            <Sidebar />
            <div className={cx(className, 'col-span-5 grid gap-2 mx-5 my-5')} style={{display: 'block'}}>
                {children}
            </div>
        </Layout>
    )
}

export default memo(StudentLayout);
