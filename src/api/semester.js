import { GET } from "../utils/agent"

export const GetCurrentSemester = (auth) => {
    const res = GET(`semester/current`, auth);
    return res;
}