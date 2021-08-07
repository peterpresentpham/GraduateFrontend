import { GET, PUT } from "../utils/agent";

export const GetBasicClassForTeacher = async (semesterTitle, auth) => {
  const res = GET(`class/teacher/basic?semester_title=${semesterTitle}`, auth);
  return res;
};

export const GetClassForStudent = async (auth) => {
  const res = GET(`class/student`, auth);
  return res;
};

export const GetDetailClassForTeacher = async (classId, auth) => {
  const res = GET(`class/teacher/detail?class_id=${classId}`, auth);
  return res;
};

export const UpdateClassScoreByTeacher = async (
  classId,
  studentScoreList,
  auth
) => {
  const res = PUT(
    `class/teacher/score?class_id=${classId}`,
    studentScoreList,
    auth
  );
  return res;
};
