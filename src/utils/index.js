import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { ADMIN, FAILED, STUDENT, SUCCESS, TEACHER } from "../constants/Common";
import { get, isArray } from 'lodash';
import { jsPDF } from 'jspdf';
import ExcelJS from 'exceljs';
import saveAs from 'file-saver';
import 'jspdf-autotable';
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

export const getFieldProps = (formik, schema, name) => {
    return {
        touched: get(formik, `touched.${name}`, false),
        error: get(formik, `errors.${name}`, ''),
        isRequired: get(schema, `fields.${name}._exclusive.required`),
        ...formik.getFieldProps(name),
    }
};

export const exportPDF = (conponent, fileName) => {
    const doc = new jsPDF();
    exportDataGridToPdf({
        jsPDFDocument: doc,
        component: conponent
    }).then(() => {
        doc.save(`${fileName}.pdf`);
    });
}

export const exportExcel = (e) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Main sheet');

    exportDataGridToExcel({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true
    }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'myproject.xlsx');
        });
    });
    e.cancel = true;
}

export const Round = (number, count) => {
    const temp = Math.pow(10, count);
    return Math.round(number * temp) / temp;
}
