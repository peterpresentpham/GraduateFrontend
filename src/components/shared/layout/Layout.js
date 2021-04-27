import React, { memo } from 'react'
import Footer from '../../footer/Footer';
import Header from '../../header/Header';
import Wrapper from '../Wrapper';
import * as styles from './Layout.module.css'

const Layout = ({ children, isAdmin = false }) => {
    const style = isAdmin ? styles.admin : styles.user
    return (
        <>
            <Header />
            <div className={style}>
                <Wrapper>
                    {children}
                </Wrapper>

            </div>
            <Footer />
        </>
    )
}

export default memo(Layout);
