import DataGrid, { Column, Export, Sorting } from "devextreme-react/data-grid"
import { navigate } from "gatsby-link";
import React, { memo, useEffect, useState } from "react"
import { GetEvaluateTeacherBySemester } from "../../api/evaluate";
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { JWT } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import CustomLine from "../../components/customchar/CustomLine";
import { formatMessage } from "devextreme/localization";
import ArrayStore from "devextreme/data/array_store";
import { exportExcel } from "../../utils";

const series = [
    { value: 'conscientious', name: formatMessage('conscientious') },
    { value: 'compliance', name: formatMessage('compliance') },
    { value: 'cooperate', name: formatMessage('cooperate') },
    { value: 'serve', name: formatMessage('serve') },
    { value: 'course', name: formatMessage('course') }
];

const select = ['conscientious', 'compliance', 'cooperate', 'serve', 'course', 'semester_id', 'semester_title']

const Evaluate = () => {
    const [evaluate, setEvaluate] = useState(null);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                const res = await GetEvaluateTeacherBySemester(jwt);
                if (res.status) setEvaluate(res.data);
                else ToastError(formatMessage('fail'));
            }
            else navigate('/login');
        })();
    }, []);

    const onFocusedRowChanging = (e) => {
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

    const onFocusedRowChanged = (e) => {
        const dataRow = e.row && e.row.data;
        setSelectItem(dataRow);
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4 mt-5 mx-5" style={{ display: 'block' }}>
                <div className="my-5">
                    <CustomLine
                        dataSource={evaluate}
                        seriesSource={series}
                        argumentField={'semester_title'}
                    />
                </div>
                <div className="mt-5">
                    <DataGrid
                        dataSource={{
                            store: new ArrayStore({ data: evaluate, key: 'semester_id' }),
                            select: select
                        }}
                        columnAutoWidth={true}
                        allowColumnReordering={true}
                        showBorders={true}
                        focusedRowEnabled={true}
                        focusedRowKey={focusedRowKey}
                        autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                        onFocusedRowChanging={onFocusedRowChanging}
                        onFocusedRowChanged={onFocusedRowChanged}
                        onExporting={exportExcel}
                    >
                        <Sorting mode="multiple" />
                        <Column
                            dataField="semester_title"
                            caption={formatMessage('semester')}
                            format="string"
                            alignment="center"
                            defaultSortOrder="des"
                        />
                        <Column caption={formatMessage('standard')} alignment="center">
                            <Column caption={formatMessage('workResult')} alignment="center">
                                <Column
                                    dataField="course"
                                    caption={formatMessage('courses')}
                                    dataType="number"
                                    alignment="center"
                                />
                                <Column
                                    dataField="research"
                                    caption={formatMessage('research')}
                                    format="fixedPoint"
                                    alignment="center"
                                />
                                <Column
                                    dataField="serve"
                                    caption={formatMessage('serve')}
                                    format="decimal"
                                    alignment="center"
                                />
                            </Column>
                            <Column caption={formatMessage('attitude')} alignment="center">
                                <Column
                                    dataField="conscientious"
                                    caption={formatMessage('conscientious')}
                                    format="decimal"
                                    alignment="center"
                                />
                                <Column
                                    dataField="compliance"
                                    caption={formatMessage('compliance')}
                                    format="decimal"
                                    alignment="center"
                                />
                                <Column
                                    dataField="cooperate"
                                    caption={formatMessage('cooperate')}
                                    format="decimal"
                                    alignment="center"
                                />
                            </Column>
                        </Column>
                        <Export enabled={true} allowExportSelectedData={true} />
                    </DataGrid>
                </div>
            </div>
        </TeacherLayout >
    )
}

export default memo(Evaluate);
