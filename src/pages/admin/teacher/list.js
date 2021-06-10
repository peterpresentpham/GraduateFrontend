import { DataGrid } from "devextreme-react";
import { Export } from "devextreme-react/chart";
import { Column, HeaderFilter, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetBasicTeacherInformation } from "../../../api/user";
import { ToastError } from "../../../components/shared/CustomToast";
import AdminLayout from "../../../components/shared/layout/AdminLayout";
import { JWT } from "../../../constants/Common";
import { GetItem } from "../../../Storages/ClientStorage";
import { exportExcel, onFocusedRowChanging } from "../../../utils";

const select = ['name', 'gender', 'email', 'degree', 'id']

const ListTeacher = () => {
    const { t } = useTranslation();
    const [teachers, setTeachers] = useState([]);
    const [selectItem, setSelectItem] = useState(null);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);

    useEffect(() => {
        (async () => {
            const temp = await GetBasicTeacherInformation(GetItem(JWT, 'local'));
            if (temp.status) setTeachers(temp.data);
            else ToastError(t('fail'));
        })();
    }, []);

    const onFocusedRowChanged = (e) => {
        const dataRow = e.row && e.row.data;
        setSelectItem(dataRow);
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    return (
        <AdminLayout className="box relative">
            <DataGrid
                dataSource={{
                    store: new ArrayStore({
                        data: teachers,
                        key: 'id'
                    }),
                    select: select
                }}
                showBorders={true}
                onExporting={e => exportExcel(e, 'teacher-list')}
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
                />
                <Column
                    dataField="degree"
                    caption={t('degree')}
                />
            </DataGrid>
        </AdminLayout>
    )
}

export default memo(ListTeacher);
