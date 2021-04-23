import { GET } from "../utils/agent"

export const GetListAccuracies = async (auth) => {
    const res = await GET(`accuracies`, auth);
    return res;
}