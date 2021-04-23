import { POST, PUT } from "../utils/agent"

export const AddNewPublication = async (data, auth) => {
    const res = await POST(`publication`, data, auth);
    return res;
}

export const EditPublication = async (publicationId, data, auth) => {
    const res = await PUT(`publication/${publicationId}`, data, auth);
    return res;
}

export const ProcessAccuracyPublication = async (publicationId, auth) =>{
    const res = await PUT(`process/publication/${publicationId}`, {'process': 'process'}, auth);
    return res;
}
