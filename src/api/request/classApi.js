import client from "../request";

export const GetBasicClassForTeacher = async (semesterTitle, auth) => {
  const res = client.get(`class/teacher/basic?semester_title=${semesterTitle}`, auth);
  return res;
};

export const GetClassForStudent = async (auth) => {
  const res = client.get(`class/student`, auth);
  return res;
};

export const GetDetailClassForTeacher = async (classId, auth) => {
  const res = client.get(`class/teacher/detail?class_id=${classId}`, auth);
  return res;
};

export const UpdateClassScoreByTeacher = async (
  classId,
  studentScoreList,
  auth
) => {
  const res = client.put(
    `class/teacher/score?class_id=${classId}`,
    studentScoreList,
    auth
  );
  return res;
};
