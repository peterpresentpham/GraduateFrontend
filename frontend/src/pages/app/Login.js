import React, { memo } from "react"
import MainForm from "../../components/login/MainForm"
import * as styles from './Login.module.css'

const Login = () => {
    return (
        <div className={styles.container}>
            <div className={styles.wrap}>
                <MainForm />
            </div>
        </div>
    )
}

export default memo(Login);