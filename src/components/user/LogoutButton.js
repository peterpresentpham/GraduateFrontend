import { useMsal } from "@azure/msal-react";
import { formatMessage } from "devextreme/localization";
import { navigate } from "gatsby-link";
import React, { memo } from "react"
import { HOME, PAGE } from "../../constants/Common";
import { UserEvent } from "../../constants/ContextEvent";
import { useUserDispatch } from "../../contexts/UserContext";
import { SetItem } from "../../Storages/ClientStorage";
import cx from 'classnames';
import { LogoutSvg } from "../Svg";

const LogoutButton = ({ text, classNameIcon, colorIcon, className }) => {
    const userDispatch = useUserDispatch();
    const { instance } = useMsal();

    const handleLogout = () => {
        // instance.logoutRedirect({ postLogoutRedirectUri: "/login" });
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        SetItem(PAGE, HOME, 'local');
        navigate('/login');
    }

    return (
        <button onClick={() => handleLogout()} className={className}>
            <LogoutSvg color={colorIcon} className={cx(classNameIcon, 'mr-3')} />
            {text ? text : formatMessage('logout')}
        </button>
    )
}

export default memo(LogoutButton);
