import { DataGrid } from "devextreme-react";
import { Export } from "devextreme-react/chart";
import { Column, HeaderFilter, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetBasicStudentInformation } from "../../../api/user";
import { ToastError } from "../../../components/shared/CustomToast";
import AdminLayout from "../../../components/shared/layout/AdminLayout"
import { JWT } from "../../../constants/Common";
import { GetItem } from "../../../Storages/ClientStorage";
import { exportExcel, onFocusedRowChanging } from "../../../utils";

const select = ['name', 'gender', 'email', 'class', 'course', 'student_id', 'id']

const ListStudent = () => {
    const { t } = useTranslation();
    const [students, setStudents] = useState([]);
    const [selectItem, setSelectItem] = useState(null);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);

    useEffect(() => {
        (async () => {
            const temp = await GetBasicStudentInformation(GetItem(JWT, 'local'));
            if (temp.status) setStudents(temp.data);
            else ToastError(t('fail'));
        })();
    }, []);

    const onFocusedRowChanged = (e) => {
        const dataRow = e.row && e.row.data;
        setSelectItem(dataRow);
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    return (
        <AdminLayout>
            <DataGrid
                dataSource={{
                    store: new ArrayStore({
                        data: students,
                        key: 'id'
                    }),
                    select: select
                }}
                showBorders={true}
                onExporting={e => exportExcel(e, 'student-list')}
                focusedRowEnabled={true}
                focusedRowKey={focusedRowKey}
                autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                onFocusedCellChanging={onFocusedRowChanging}
                onFocusedCellChanged={onFocusedRowChanged}
            >
                <Paging defaultPageSize={20} />
                <SearchPanel visible={true} />
                <Sorting mode="multiple" />
                <HeaderFilter visible={true} allowSearch={true} />
                <Export enabled={true} allowExportSelectedData={true} />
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
            </DataGrid>
        </AdminLayout>
    )
}

export default memo(ListStudent);
