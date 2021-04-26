import { GET, POST, PUT } from "../utils/agent"

export const CreateAnswer = async (data, auth) => {
    const res = POST(`answer`, data, auth);
    return res;
}

export const GetAnswerByStudent = async (courseId, classId, auth) => {
    const res = GET(`answer-student?courseId=${courseId}&classId=${classId}`, auth);
    return res;
}

export const GetAnswerByTeacher = async (courseId, classId, auth) =>{
    const res = GET(`answer-teacher?courseId=${courseId}&classId=${classId}`, auth);
    return res;
}

export const EditAnswerByStudent = async (courseId, classId, data, auth) =>{
    const res = PUT(`answer-student?courseId=${courseId}&classId=${classId}`, data, auth);
    return res;
}
