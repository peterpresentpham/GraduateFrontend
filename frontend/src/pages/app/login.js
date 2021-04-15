import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import CustomHelmet from "../../components/shared/CustomHelmet";
import MainFormLogin from "../../components/user/login/MainFormLogin"

const Login = () => {
    const { t } = useTranslation();

    return (
        <>
            <CustomHelmet title={t('header.login')} />
            <MainFormLogin />
        </>
    )
}

export default memo(Login);