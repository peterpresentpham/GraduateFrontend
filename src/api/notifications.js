import { GET, PUT } from "../utils/agent"

export const GetAllNewNotification = async (auth) => {
    const res = await GET(`notification/all-new`, auth);
    return res;
}

export const GetDetailNotification = async (notificationId, auth) => {
    const res = await GET(`notification/detail/${notificationId}`, auth);
    return res;
}

export const ProcessNotification = async (notificationId, notificationStatus, auth) => {
    const res = await PUT(`notification/process/${notificationId}?notification_status=${notificationStatus}`,
        {}, auth);
    return res;
}

export const AdminProcessNotification = async (notificationId, notificationStatus, auth) => {
    const res = await PUT(`notification/process-admin/${notificationId}?notification_status=${notificationStatus}`,
        {}, auth);
    return res;
}
