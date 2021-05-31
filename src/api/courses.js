import { GET } from "../utils/agent"

export const GetCourseByAdmin = (auth) => {
    const res = GET(`course/admin`, auth);
    return res;
}