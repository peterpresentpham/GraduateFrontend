import React, { memo } from 'react'
import Footer from '../../footer/Footer';
import Header from '../../header/Header';
import * as styles from './Layout.module.css'

const Layout = ({ children, isAdmin = false }) => {
    const style = isAdmin ? styles.admin : styles.user
    return (
        <>
            <Header />
            <div className={style}>
                {children}
            </div>
            <Footer />
        </>
    )
}

export default memo(Layout);
