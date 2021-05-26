import { formatMessage } from "devextreme/localization"
import React, { memo } from "react"
import CustomHelmet from "../components/shared/CustomHelmet"
import MainForgetPassword from "../components/user/authentication/MainForgetPassword"

const ForgetPassword = () => {
    return (
        <>
            <CustomHelmet title={formatMessage('forgotPassword')} />
            <MainForgetPassword />
        </>
    )
}

export default memo(ForgetPassword)
