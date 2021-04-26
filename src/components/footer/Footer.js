import React, { memo } from 'react'
import * as styles from './Footer.module.css'

const Footer = () =>{
    return(
        <div className={styles.footer}>
            <div className={styles.text}>
                <p>Đại học bách khoa Hà Nội</p>
                <p className={styles.normal}>Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội</p>
            </div>
        </div>
    )
}

export default memo(Footer);
