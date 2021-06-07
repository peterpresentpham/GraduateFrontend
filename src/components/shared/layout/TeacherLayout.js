import React, { memo } from 'react'
import Sidebar from '../../sidebar/teacher/Sidebar'
import Layout from './Layout'
import cx from 'classnames'
import { HOME } from '../../../constants/Common'

const TeacherLayout = ({ children, className, page = HOME }) => {
    return (
        <Layout>
            <Sidebar active={page} />
            <div className={cx(className, 'col-span-5 grid gap-2 mx-5 my-5 bg-white')} style={{ display: 'block' }}>
                {children}
            </div>
        </Layout>
    )
}

export default memo(TeacherLayout);
