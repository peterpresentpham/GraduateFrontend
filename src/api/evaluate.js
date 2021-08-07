import { GET } from "../utils/agent";

export const GetEvaluateByTeacher = (auth) => {
  const res = GET(`evaluate-teacher/teacher`, auth);
  return res;
};

export const GetEvaluateByAdminWithSemester = (semesterTitle, auth) => {
  const res = GET(
    `evaluate-teacher/admin?semester_title=${semesterTitle}`,
    auth
  );
  return res;
};

export const GetEvaluateByAdminWithCurrentSemester = (auth) => {
  const res = GET(`evaluate-teacher/admin`, auth);
  return res;
};
