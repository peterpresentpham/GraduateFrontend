import { GET, PUT } from "../utils/agent"

export const GetListAccuracies = async (auth) => {
    const res = await GET(`accuracies`, auth);
    return res;
}

export const AccuracyAdminEdit = async (isAccuracy, accuracyId, auth) => {
    const res = await PUT(`submit-edit/accuracy/${accuracyId}`,
        { 'isAccuracy': isAccuracy }, auth)
    return res;
}

export const AccuracyAdminNew = async (isAccuracy, accuracyId, auth) => {
    const res = await PUT(`submit-new/accuracy/${accuracyId}`, {
        'isAccuracy': isAccuracy
    }, auth)
    return res;
}

export const AccuracyAdminExist = async (isAccuracy, accuracyId, auth) => {
    const res = await PUT(`submit-exist/accuracy/${accuracyId}`, {
        'isAccuracy': isAccuracy
    }, auth)
    return res;
}
