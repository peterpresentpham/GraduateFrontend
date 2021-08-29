import client from "../request";

export const GetQuestionByCourse = async (courseId, auth) => {
  const res = await client.get(`questions/course?course_id=${courseId}`, auth);
  return res;
};

export const UpdateQuestionByCourse = async (courseId, data, auth) => {
  const res = await client.put(
    `question/course?course_id=${courseId}`,
    { data: data },
    auth
  );
  return res;
};
