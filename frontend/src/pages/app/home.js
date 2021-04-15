import React, { memo } from "react"
import { useTranslation } from "react-i18next"
import Landing from "../../components/landing/Landing"
import CustomHelmet from "../../components/shared/CustomHelmet"

const Home = () => {
    const { t } = useTranslation();

    return (
        <>
            <CustomHelmet title={t('header.home')} />
            <Landing />
        </>
    )
}

export default memo(Home)
