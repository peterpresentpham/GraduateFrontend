import client from "../request";

export const GetAllNotification = async (auth) => {
  const res = await client.get(`notification/list`, auth);
  return res;
};

export const GetDetailNotification = async (notificationId, auth) => {
  const res = await client.get(`notification/detail/${notificationId}`, auth);
  return res;
};

export const ProcessNotification = async (
  notificationId,
  notificationStatus,
  auth
) => {
  const res = await client.put(
    `notification/process/${notificationId}?notification_status=${notificationStatus}`,
    {},
    auth
  );
  return res;
};

export const AdminProcessNotification = async (
  notificationId,
  notificationStatus,
  auth
) => {
  const res = await client.put(
    `notification/process-admin/${notificationId}?notification_status=${notificationStatus}`,
    {},
    auth
  );
  return res;
};
