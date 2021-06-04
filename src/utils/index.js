import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { ADMIN, FAILED, STUDENT, SUCCESS, TEACHER } from "../constants/Common";
import { isArray } from 'lodash';
import * as ExcelJS from 'exceljs/dist/exceljs.min.js'
import saveAs from 'file-saver';
import dayjs from 'dayjs';

export const getModalText = (isEditMode, type, formatMessage) =>
    isEditMode
        ? `${formatMessage('edit')} ${type}`
        : `${formatMessage('add')} ${type}`;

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

export const isFileImage = (file) => {
    const acceptedImageTypes = ['image/jpeg', 'image/png'];
    return file && acceptedImageTypes.includes(file.type);
};

export const exportExcel = (e, fileName = 'myproject') => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Main sheet');

    exportDataGridToExcel({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true
    }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), `${fileName}.xlsx`);
        });
    });
    e.cancel = true;
}

export const Round = (number, count) => {
    const temp = Math.pow(10, count);
    return Math.round(number * temp) / temp;
}

export const GetLastDate = (dateString, t) => {
    const currentDate = new Date();
    const date1 = new Date(dateString);
    const result = (currentDate - date1) / 1000;
    const temp = result / 60;
    if (temp < 1) return `${Math.floor(result)} ${t('second')} ${t('late')}`;
    const temp1 = temp / 60;
    if (temp1 < 1) return `${Math.floor(temp)} ${t('minute')} ${t('late')}`;
    const temp2 = temp1 / 24;
    if (temp2 < 1) return `${Math.floor(temp1)} ${t('hour')} ${t('late')}`;
    const temp3 = temp2 / 365;
    if (temp3 < 1) return `${Math.floor(temp2)} ${t('day')} ${t('late')}`;
    return `${temp3} ${t('year')} ${t('late')}`;
}

export const onFocusedRowChanging = (e) => {
    var rowsCount = e.component.getVisibleRows().length,
        pageCount = e.component.pageCount(),
        pageIndex = e.component.pageIndex(),
        key = e.event && e.event.key;

    if (key && e.prevRowIndex === e.newRowIndex) {
        if (e.newRowIndex === rowsCount - 1 && pageIndex < pageCount - 1) {
            e.component.pageIndex(pageIndex + 1).done(function () {
                e.component.option('focusedRowIndex', 0);
            });
        } else if (e.newRowIndex === 0 && pageIndex > 0) {
            e.component.pageIndex(pageIndex - 1).done(function () {
                e.component.option('focusedRowIndex', rowsCount - 1);
            });
        }
    }
}
