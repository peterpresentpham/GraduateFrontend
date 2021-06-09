import { formatMessage } from "devextreme/localization";
import React, { memo } from "react"
import { BASE_URL, HOME, PAGE } from "../../constants/Common";
import { UserEvent } from "../../constants/ContextEvent";
import { useUserDispatch } from "../../contexts/UserContext";
import { SetItem } from "../../Storages/ClientStorage";
import { LogoutSvg } from "../Svg";

const LogoutButton = ({ text, size = '24', colorIcon, className, textClass }) => {
    const userDispatch = useUserDispatch();

    const handleLogout = () => {
        userDispatch({
            'type': UserEvent.LOGOUT
        })
        SetItem(PAGE, HOME, 'local');
        window.location.replace(`${BASE_URL.FRONTEND_ROOT_URL}/login`);
    }

    return (
        <button onClick={() => handleLogout()} className={className}>
            <LogoutSvg color={colorIcon} size={size} />
            <h1 className={textClass}>{text ? text : formatMessage('logout')}</h1>
        </button>
    )
}

export default memo(LogoutButton);
