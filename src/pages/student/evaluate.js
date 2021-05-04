import React, { memo } from "react"
import StudentLayout from "../../components/shared/layout/StudentLayout"
import * as styles from './student.module.css'

const Evaluate = () => {
    return (
        <StudentLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>

            </div>
        </StudentLayout>
    )
}

export default memo(Evaluate)
