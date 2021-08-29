import client from "../request";

export const GetCurrentSemester = (auth) => {
  const res = client.get(`semester/current`, auth);
  return res;
};

export const GetAllSemesters = (auth) => {
  const res = client.get(`semester/all`, auth);
  return res;
};
