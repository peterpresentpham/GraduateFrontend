import { GET, PUT } from "../utils/agent"

export const GetListAccuracies = async (auth) => {
    const res = await GET(`accuracies`, auth);
    return res;
}

export const AccuracyAdminEdit = async (isAccuracy, accuracyId, auth) => {
    const res = await PUT(`accuracy/submit-edit/${accuracyId}`, { 'isAccuracy': isAccuracy }, auth)
    return res;
}
