import { Column } from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetBasicStudentInformation } from "../../../api/user";
import BaseDataGrid from "../../../components/devextreme/BaseDataGrid";
import { ToastError } from "../../../components/shared/CustomToast";
import AdminLayout from "../../../components/shared/layout/AdminLayout"
import { JWT } from "../../../constants/Common";
import { GetItem } from "../../../Storages/ClientStorage";
import { exportExcel } from "../../../utils";

const select = ['name', 'gender', 'email', 'class', 'course', 'student_id', 'id']

const ListStudent = () => {
    const { t } = useTranslation();
    const [students, setStudents] = useState([]);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);

    useEffect(() => {
        (async () => {
            const temp = await GetBasicStudentInformation(GetItem(JWT, 'local'));
            if (temp.status) setStudents(temp.data);
            else ToastError(t('fail'));
        })();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const onFocusedRowChanged = (e) => {
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    return (
        <AdminLayout>
            <BaseDataGrid
                dataSource={{
                    store: new ArrayStore({ data: students, key: 'id' }),
                    select: select
                }}
                onExporting={e => exportExcel(e, 'student-list')}
                focusedRowEnabled={true}
                focusedRowKey={focusedRowKey}
                autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                onFocusedRowChanged={onFocusedRowChanged}
            >
                <Column
                    dataField="name"
                    caption={t('name')}
                    defaultSortOrder="des"
                />
                <Column
                    dataField="gender"
                    caption={t('gender')}
                />
                <Column
                    dataField="email"
                    caption="email"
                    width="30%"
                />
                <Column
                    dataField="class"
                    caption={t('class')}
                />
                <Column
                    dataField="course"
                    caption={t('_course')}
                />
                <Column
                    dataField="student_id"
                    caption={t('student_id')}
                />
            </BaseDataGrid>
        </AdminLayout>
    )
}

export default memo(ListStudent);
