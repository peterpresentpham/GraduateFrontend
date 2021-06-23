import React, { memo, useEffect } from "react"
import AdminLayout from "../../components/shared/layout/AdminLayout"
import { JWT } from "../../constants/Common";
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext";
import { GetUserProfile } from "../../api/user";
import { GetItem } from "../../Storages/ClientStorage";
import { UserEvent } from "../../constants/ContextEvent";
import { ToastError } from "../../components/shared/CustomToast";
import CommonSetting from "../../components/user/CommonSetting";

const Setting = () => {
    const userDispatch = useUserDispatch();
    const user = useUserSelector();

    useEffect(() => {
        (async () => {
            if (user === undefined) {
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
        <AdminLayout className="box bg-primary-50">
            <CommonSetting />
        </AdminLayout>
    )
}

export default memo(Setting);
