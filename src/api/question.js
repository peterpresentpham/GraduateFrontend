import { GET, PUT } from "../utils/agent";

export const GetQuestionByCourse = async (courseId, auth) => {
  const res = await GET(`questions/course?course_id=${courseId}`, auth);
  return res;
};

export const UpdateQuestionByCourse = async (courseId, data, auth) => {
  const res = await PUT(
    `question/course?course_id=${courseId}`,
    { data: data },
    auth
  );
  return res;
};
