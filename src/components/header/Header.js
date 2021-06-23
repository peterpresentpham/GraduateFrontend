import React, { memo } from "react"
import * as styles from './Header.module.css'
import logo from '../../images/logo.png';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className="container mx-auto pl-8 flex items-center justify-between">
                <div className="uppercase text-blue-700 flex flex-col items-center">
                    <img src={logo} alt="hust" />
                </div>
                <div className="flex items-center">
                    <button className="ml-4 w-6 h-6 flex flex-col lg:hidden mr-8">
                        <span className={styles.roundedSpan}></span>
                        <span className={styles.roundedSpan}></span>
                        <span className={styles.roundedSpan}></span>
                    </button>
                </div>
            </div>
        </header>
    )
}

export default memo(Header);
