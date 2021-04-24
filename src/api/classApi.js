import { GET } from '../utils/agent';

export const GetBasicClassForTeacher = async (auth) => {
    const res = GET(`class/teacher/basic`, auth);
    return res;
}

export const GetClassForStudent = async (auth) => {
    const res = GET(`class/student`, auth);
    return res;
}
