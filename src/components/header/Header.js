import React, { memo } from "react"
import * as styles from './Header.module.css'

const Header = () => {
    return (
        <header className="h-24 sm:h-32 flex items-center">
            <div className="container mx-auto pl-8 flex items-center justify-between">
                <div className="uppercase text-blue-700 flex flex-col items-center">
                    <div className="text-2xl">Logo<strong className="font-bold">Company</strong></div>
                    <small className="tracking-widest">Your tagline goes here</small>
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
