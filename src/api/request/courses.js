import client from "../request";

export const GetCourseByAdmin = (auth) => {
  const res = client.get(`course/admin`, auth);
  return res;
};
