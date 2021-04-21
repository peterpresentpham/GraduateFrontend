import { ADMIN, FAILED, STUDENT, SUCCESS, TEACHER } from "../constants/Common";
import { get, isArray } from 'lodash';
import { v4 as uuidv4 } from "uuid";
import dayjs from 'dayjs';

export const getModalText = (isEditMode, type, t) =>
    isEditMode
        ? `${t('button.edit')} ${type}`
        : `${t('button.add')} ${type}`;

export const handleKeyUp = (event, action) => {
    (event.which === 13 || event.which === 32) && action();
};

export const formatDate = ({ date, language = 'vi', includeDay = false }) => {
	const template = includeDay ? 'DD MMMM YYYY' : 'MMMM YYYY';

	return dayjs(date).locale(language.substr(0, 2)).format(template);
};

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
                // element['id'] = uuidv4();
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

export const getFieldProps = (formik, schema, name) => {
    return {
        touched: get(formik, `touched.${name}`, false),
        error: get(formik, `errors.${name}`, ''),
        isRequired: get(schema, `fields.${name}._exclusive.required`),
        ...formik.getFieldProps(name),
    }
};
