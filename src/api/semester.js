import { GET } from "../utils/agent"

export const GetCurrentSemester = (auth) => {
    const res = GET(`semester/current`, auth);
    return res;
}

export const GetAllSemesters = (auth) => {
    const res = GET(`semester/all`, auth);
    return res;
}
