import { formatMessage } from "devextreme/localization";
import React, { memo } from "react"
import BaseHelmet from "../components/shared/BaseHelmet";
import MainFormLogin from "../components/user/authentication/MainFormLogin"

const Login = () => {
    return (
        <>
            <BaseHelmet title={formatMessage('login')} />
            <MainFormLogin />
        </>
    )
}

export default memo(Login);