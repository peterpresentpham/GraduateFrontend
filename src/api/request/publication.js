import client from "../request";

export const CheckExistPublication = async (data, auth) => {
  const res = await client.put(`check/exist-publication`, data, auth);
  return res;
};

export const AddNewPublication = async (data, auth) => {
  const res = await client.post(`publication`, data, auth);
  return res;
};

export const AddExistPublication = async (data, auth) => {
  const res = await client.post(`exist-publication`, data, auth);
  return res;
};

export const GetPublicationByTeacher = async (auth) => {
  const res = await client.get(`publication/teacher`, auth);
  return res;
};

export const GetDetailPublicationByTeacher = async (auth) => {
  const res = await client.get(`publication-status/detail`, auth);
  return res;
};

export const GetPublicationByAdmin = async (auth) => {
  const res = await client.get(`publication/admin`, auth);
  return res;
};

export const EditPublication = async (publicationId, data, auth) => {
  const res = await client.put(`publication/${publicationId}`, data, auth);
  return res;
};

export const DeletePublication = async (publicationId, auth) => {
  const res = await client.delete(`publication/${publicationId}`, auth);
  return res;
};

export const ReturnAccuracyPublication = async (publicationId, auth) => {
  const res = await client.put(`return/publication/${publicationId}`, {}, auth);
  return res;
};

export const PermitAccuracyPublication = async (publicationId, auth) => {
  const res = await client.put(`permit/publication/${publicationId}`, {}, auth);
  return res;
};

export const GetAllWeightTitles = async (auth) => {
  const res = await client.get("weight/all-title", auth);
  return res;
};
