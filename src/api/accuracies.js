import { GET, PUT } from "../utils/agent"

export const GetListAccuraciesByAdmin = async (auth) => {
    const res = await GET(`accuracies`, auth);
    return res;
}

export const AccuracyAdminPublication = async (accuracy, accuracyId, auth) => {
    const res = await PUT(`submit/accuracy/${accuracyId}`,
        { 'status': accuracy }, auth)
    return res;
}
