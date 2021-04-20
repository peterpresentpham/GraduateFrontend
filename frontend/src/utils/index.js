import { ADMIN, FAILED, STUDENT, SUCCESS, TEACHER } from "../constants/Common"
import { isArray } from 'lodash'

export const getModalText = (isEditMode, type, t) =>
	isEditMode
		? `${t('shared.buttons.edit')} ${type}`
		: `${t('shared.buttons.add')} ${type}`;

export const ConvertStatus = (status) => {
    if (status == SUCCESS) return true;
    else if (status == FAILED) return false;
    else return status;
}

export const initTeacherState = (state) => {
    state.role = TEACHER;
    const keys = ['publication', 'course', 'project', 'research'];
    keys.forEach(key => {
        if (isArray(state[key])) {
            state[key] = state[key].map((element, index) => {
                element['detail'] = false;
                return element;
            })
        }
    })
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
