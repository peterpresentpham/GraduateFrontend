import { GET, POST } from "../utils/agent"

export const UpdateAnswerByStudent = async (classManageId, data, auth) => {
    const res = POST(`answer-student?class_manage_id=${classManageId}`, data, auth);
    return res;
}

export const GetAnswerByStudent = async (classManageId, auth) => {
    const res = GET(`answer-student?class_manage_id=${classManageId}`, auth);
    return res;
}

export const GetDetailByTeacherSemester = async (semesterTitle, auth) => {
    const res = GET(`detail-semester/answer-static-teacher?semester_title=${semesterTitle}`, auth);
    return res;
}

export const GetStatisticByTeacherClass = async (classId, auth) => {
    const res = GET(`answer-statistic-teacher?class_id=${classId}`, auth);
    return res;
}

export const GetFeedbackByTeacherClass = async (classId, auth) => {
    const res = GET(`answer-feedback-teacher?class_id=${classId}`, auth);
    return res;
}
