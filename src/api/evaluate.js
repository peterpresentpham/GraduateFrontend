import { GET } from "../utils/agent"

export const GetEvaluateTeacherBySemester = (semesterTitle, auth) =>{
    const res = GET(`evaluate-teacher/semester?start_semester_title=${semesterTitle}`, auth);
    return res;
}
