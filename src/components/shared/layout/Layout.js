import React, { memo } from 'react'
import Footer from '../../footer/Footer';
import Header from '../../header/Header';
import Wrapper from '../Wrapper';
import cx from 'classnames';

const Layout = ({ children, className }) => {
    return (
        <>
            <Header />
            <div className={cx(className, "min-h-screen bg-white grid grid-cols-6 gap-4 block")}>
                <Wrapper>
                    {children}
                </Wrapper>
            </div>
            <Footer />
        </>
    )
}

export default memo(Layout);
