import { GET } from "../utils/agent"

export const GetAllNewNotification = async (auth) => {
    const res = await GET(`notification/all-new`, auth);
    return res;
}

export const GetDetailNotification = async (notificationId, auth) =>{
    const res = await GET(`notification/detail/${notificationId}`, auth);
    return res;
}
