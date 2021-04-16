import React, { memo } from "react"
import * as styles from './Header.module.css'

const Header = () => {
    return (
        <header class="h-24 sm:h-32 flex items-center">
            <div class="container mx-auto pl-8 flex items-center justify-between">
                <div class="uppercase text-blue-700 flex flex-col items-center">
                    <div class="text-2xl">Logo<strong class="font-bold">Company</strong></div>
                    <small class="tracking-widest">Your tagline goes here</small>
                </div>
                <div class="flex items-center">
                    <button class="ml-4 w-6 h-6 flex flex-col lg:hidden mr-8">
                        <span class={styles.roundedSpan}></span>
                        <span class={styles.roundedSpan}></span>
                        <span class={styles.roundedSpan}></span>
                    </button>
                </div>
            </div>
        </header>
    )
}

export default memo(Header);
