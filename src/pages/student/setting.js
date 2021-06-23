import React, { memo, useEffect } from "react"
import StudentLayout from "../../components/shared/layout/StudentLayout"
import { JWT, SETTING } from "../../constants/Common";
import { GetUserProfile } from "../../api/user";
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext";
import { GetItem } from "../../Storages/ClientStorage";
import { UserEvent } from "../../constants/ContextEvent";
import { ToastError } from "../../components/shared/CustomToast";
import CommonSetting from "../../components/user/CommonSetting";

const Setting = () => {
    const userDispatch = useUserDispatch();
    const userState = useUserSelector();

    useEffect(() => {
        (async () => {
            if (userState === undefined) {
                const result = await GetUserProfile(GetItem(JWT, 'local'));
                if (result.status) {
                    userDispatch({
                        'type': UserEvent.INIT_USER,
                        'payload': result.data
                    })
                }
                else ToastError(result.data);
            }
        })();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <StudentLayout className="box bg-primary-50" page={SETTING}>
            <CommonSetting />
        </StudentLayout>
    )
}

export default memo(Setting)
