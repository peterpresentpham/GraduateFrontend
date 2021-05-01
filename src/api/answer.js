import { GET, POST } from "../utils/agent"

export const UpdateAnswerByStudent = async (classManageId, data, auth) => {
    const res = POST(`answer-student?class_manage_id=${classManageId}`, data, auth);
    return res;
}

export const GetAnswerByStudent = async (classManageId, auth) => {
    const res = GET(`answer-student?class_manage_id=${classManageId}`, auth);
    return res;
}

export const GetAnswerByTeacher = async (courseId, classId, auth) =>{
    const res = GET(`answer-teacher?courseId=${courseId}&classId=${classId}`, auth);
    return res;
}
