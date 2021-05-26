import { formatMessage } from "devextreme/localization";
import React, { memo } from "react"
import CustomHelmet from "../components/shared/CustomHelmet";
import MainFormRegister from "../components/user/authentication/MainFormRegister"

const Register = () => {
    return (
        <>
            <CustomHelmet title={formatMessage('register')} />
            <MainFormRegister />
        </>
    )
}

export default memo(Register);