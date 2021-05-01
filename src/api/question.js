import { GET } from '../utils/agent';

export const GetQuestionByCourse = async (courseId, auth) => {
    const res = await GET(`questions-course?course_id=${courseId}`, auth);
    return res;
}