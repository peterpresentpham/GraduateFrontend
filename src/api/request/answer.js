import client from "../request";

export const UpdateAnswerByStudent = async (classManageId, data, auth) => {
  const res = client.post(
    `answer/student?class_manage_id=${classManageId}`,
    data,
    auth
  );
  return res;
};

export const GetAnswerByStudent = async (classManageId, auth) => {
  const res = client.get(
    `answer/student?class_manage_id=${classManageId}`,
    auth
  );
  return res;
};

export const GetDetailByTeacherSemester = async (semesterTitle, auth) => {
  const res = client.get(
    `detail/statistic-semester/teacher?semester_title=${semesterTitle}`,
    auth
  );
  return res;
};

export const GetStatisticByTeacherClass = async (classId, auth) => {
  const res = client.get(
    `detail/statistic-class/teacher?class_id=${classId}`,
    auth
  );
  return res;
};

export const GetFeedbackByTeacherClass = async (classId, auth) => {
  const res = client.get(
    `feedback/answer-class/teacher?class_id=${classId}`,
    auth
  );
  return res;
};
