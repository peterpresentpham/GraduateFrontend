import { GET } from '../utils/agent';

export const GetAllQuestion = async (auth) => {
    const res = await GET(`questions`, auth);
    return res;
}