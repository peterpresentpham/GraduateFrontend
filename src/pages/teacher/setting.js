import React, { memo, useEffect } from "react"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { JWT, SETTING } from "../../constants/Common"
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext"
import { GetUserProfile } from "../../api/user"
import { GetItem } from "../../Storages/ClientStorage"
import { UserEvent } from "../../constants/ContextEvent"
import { ToastError } from "../../components/shared/CustomToast"
import CommonSetting from "../../components/user/CommonSetting"

const Setting = () => {
    const userDispatch = useUserDispatch();
    const user = useUserSelector();

    useEffect(() => {
        (async () => {
            if (user === {}) {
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
    }, [user, userDispatch]);

    return (
        <TeacherLayout className="bg-primary-50" page={SETTING}>
            <CommonSetting />
        </TeacherLayout>
    )
}

export default memo(Setting);
