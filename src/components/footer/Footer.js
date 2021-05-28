import React, { memo } from 'react'
import { useTranslation } from 'react-i18next'
import * as styles from './Footer.module.css'

const Footer = () => {
    const { t } = useTranslation();

    return (
        <div className={styles.footer}>
            <div className={styles.text}>
                <p>{t('HanoiUniversityScience')}</p>
                <p className={styles.normal}>{t('universityAddress')}</p>
            </div>
        </div>
    )
}

export default memo(Footer);
