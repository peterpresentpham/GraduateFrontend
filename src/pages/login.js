import { formatMessage } from "devextreme/localization";
import React, { memo } from "react"
import CustomHelmet from "../components/shared/CustomHelmet";
import MainFormLogin from "../components/user/authentication/MainFormLogin"

const Login = () => {
    return (
        <>
            <CustomHelmet title={formatMessage('login')} />
            <MainFormLogin />
        </>
    )
}

export default memo(Login);