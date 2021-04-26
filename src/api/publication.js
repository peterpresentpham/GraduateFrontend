import { POST, PUT, DELETE, GET } from "../utils/agent"

// export const CheckExistPublication = async ()

export const AddNewPublication = async (data, auth) => {
    const res = await POST(`publication`, data, auth);
    return res;
}

export const GetPublicationByTeacher = async (auth) => {
    const res = await GET(`publication-status`, auth);
    return res;
}

export const EditPublication = async (publicationId, data, auth) => {
    const res = await PUT(`publication/${publicationId}`, data, auth);
    return res;
}

export const ProcessAccuracyPublication = async (publicationId, auth) => {
    const res = await PUT(`process/publication/${publicationId}`, { 'process': 'process' }, auth);
    return res;
}

export const DeletePublication = async (publicationId, auth) => {
    const res = await DELETE(`publication/${publicationId}`, auth);
    return res;
}

export const ReturnAccuracyPublication = async (publicationId, auth) => {
    const res = await PUT(`return/publication/${publicationId}`, {}, auth);
    return res;
}
