import { GET } from "../utils/agent"

export const GetEvaluateTeacherBySemester = (semesterTitle, auth) =>{
    const res = GET(`evaluate-teacher/semester/${semesterTitle}`, auth);
    return res;
}
