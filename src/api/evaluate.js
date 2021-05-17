import { GET } from "../utils/agent"

export const GetEvaluateTeacherBySemester = (auth) =>{
    const res = GET(`evaluate-teacher/semester`, auth);
    return res;
}
