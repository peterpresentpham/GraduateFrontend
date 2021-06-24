import { Column } from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetBasicTeacherInformation } from "../../../api/user";
import BaseDataGrid from "../../../components/devextreme/BaseDataGrid";
import { ToastError } from "../../../components/shared/CustomToast";
import AdminLayout from "../../../components/shared/layout/AdminLayout";
import { JWT } from "../../../constants/Common";
import { GetItem } from "../../../Storages/ClientStorage";
import { exportExcel } from "../../../utils";

const select = ['name', 'gender', 'email', 'degree', 'id']

const ListTeacher = () => {
    const { t } = useTranslation();
    const [teachers, setTeachers] = useState([]);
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
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    return (
        <AdminLayout className="box relative">
            <BaseDataGrid
                dataSource={{
                    store: new ArrayStore({ data: teachers, key: 'id' }),
                    select: select
                }}
                onExporting={e => exportExcel(e, 'teacher-list')}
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
                />
                <Column
                    dataField="degree"
                    caption={t('degree')}
                />
            </BaseDataGrid>
        </AdminLayout>
    )
}

export default memo(ListTeacher);
