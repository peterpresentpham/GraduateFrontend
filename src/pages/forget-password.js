import { formatMessage } from "devextreme/localization"
import React, { memo } from "react"
import BaseHelmet from "../components/shared/BaseHelmet"
import MainForgetPassword from "../components/user/authentication/MainForgetPassword"

const ForgetPassword = () => {
    return (
        <>
            <BaseHelmet title={formatMessage('forgotPassword')} />
            <MainForgetPassword />
        </>
    )
}

export default memo(ForgetPassword)
