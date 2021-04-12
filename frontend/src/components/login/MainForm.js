import React, { memo } from 'react'
import * as styles from './MainForm.module.css'

const MainForm = () => {
    return(
        <div className={styles.wrap}>
            <div className={styles.formTitle}>
                <span></span>
            </div>
        </div>
    )
}

export default memo(MainForm);
