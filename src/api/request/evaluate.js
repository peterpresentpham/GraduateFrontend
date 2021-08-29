import client from "../request";

export const GetEvaluateByTeacher = (auth) => {
  const res = client.get(`evaluate-teacher/teacher`, auth);
  return res;
};

export const GetEvaluateByAdminWithSemester = (semesterTitle, auth) => {
  const res = client.get(
    `evaluate-teacher/admin?semester_title=${semesterTitle}`,
    auth
  );
  return res;
};

export const GetEvaluateByAdminWithCurrentSemester = (auth) => {
  const res = client.get(`evaluate-teacher/admin`, auth);
  return res;
};
