import { ADMIN, FAILED, STUDENT, SUCCESS, TEACHER } from "../constants/Common"

export const ConvertStatus = (status) => {
    if (status == SUCCESS) return true;
    else if (status == FAILED) return false;
    else return status;
}

export const initTeacherState = (state) => {
    state.role = TEACHER;
    return state;
}

export const initStudentState = (state) => {
    state.role = STUDENT;
    return state;
}

export const initAdminState = (state) => {
    state.role = ADMIN;
    return state;
}
