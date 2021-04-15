import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import CustomHelmet from "../../components/shared/CustomHelmet";
import MainFormRegister from "../../components/user/register/MainFormRegister"

const Register = () => {
    const { t } = useTranslation();

    return (
        <>
            <CustomHelmet title={t('header.register')} />
            <MainFormRegister />
        </>
    )
}

export default memo(Register);