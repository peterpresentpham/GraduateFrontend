import DataGrid, { Column, Export, Paging, Sorting } from "devextreme-react/data-grid"
import { navigate } from "gatsby-link";
import cx from 'classnames'
import React, { memo, useEffect, useState } from "react"
import { GetEvaluateByTeacher } from "../../api/evaluate";
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { JWT } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import CustomLine from "../../components/customchar/CustomLine";
import { formatMessage } from "devextreme/localization";
import ArrayStore from "devextreme/data/array_store";
import { exportExcel, Round } from "../../utils";
import * as styles from './teacher.module.css';

const series = [
    { value: 'conscientious', name: formatMessage('conscientious') },
    { value: 'compliance', name: formatMessage('compliance') },
    { value: 'cooperate', name: formatMessage('cooperate') },
    { value: 'serve', name: formatMessage('serve') },
    { value: 'course', name: formatMessage('course') },
    { value: 'research', name: formatMessage('research') }
];

const select = ['conscientious', 'research', 'compliance', 'cooperate', 'serve', 'course', 'course_apartment', 'course_student', 'research_raw', 'semester_id', 'semester_title']

const Evaluate = () => {
    const [evaluate, setEvaluate] = useState(null);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                const res = await GetEvaluateByTeacher(jwt);
                if (res.status) {
                    const data = res.data;
                    const tempArray = data.map((element, index) => {
                        if (element['course_student'] == 0) element['course'] = Round(element['course_apartment'] / 2, 2);
                        else element['course'] = Round(0.3 * element['course_apartment'] + 1.4 * element['course_student'], 2);
                        element['research'] = 0;
                        element['research_raw'].forEach((element1, index1) => {
                            element['research'] += element1['knc'];
                        })
                        element['research'] = element['research'] * 10;
                        return element;
                    })
                    setEvaluate(tempArray);
                }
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
                <div className="my-5">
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
                                    dataType="number"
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
                    <div className="w-full border-2 border-gray-300 rounded-md my-5 p-2" style={{ minHeight: '100px' }}>
                        {selectItem &&
                            <div className="grid flex">
                                <div className={cx('justify-center', styles.detailSection)}>
                                    <div>
                                        {`${formatMessage('conscientious')}: `}
                                        <b className="text-red-800">{`${selectItem['conscientious']} / 10`}</b>
                                    </div>
                                    <div className="ml-8">
                                        {`${formatMessage('compliance')}: `}
                                        <b className="text-red-800">{`${selectItem['compliance']} / 10`}</b>
                                    </div>
                                    <div className="ml-8">
                                        {`${formatMessage('cooperate')}: `}
                                        <b className="text-red-800">{`${selectItem['cooperate']} / 10`}</b>
                                    </div>
                                    <div className="ml-8">
                                        {`${formatMessage('serve')}: `}
                                        <b className="text-red-800">{`${selectItem['serve']} / 10`}</b>
                                    </div>
                                </div>
                                <div className={cx('justify-center', styles.detailSection)}>
                                    <div>
                                        {`${formatMessage('course_apartment')}: `}
                                        <b className="text-red-800">{`${selectItem['course_apartment']} / 10`}</b>
                                    </div>
                                    <div className="ml-8">
                                        {`${formatMessage('course_student')}: `}
                                        <b className="text-red-800">{`${selectItem['course_student']} / 5`}</b>
                                    </div>
                                </div>
                                <div className={styles.detailSection}>
                                    <DataGrid
                                        dataSource={selectItem['research_raw']}
                                        showBorders={true}
                                    >
                                        <Paging defaultPageSize={10} />
                                        <Column
                                            dataField="title"
                                            caption={formatMessage('title')}
                                            width="80%"
                                        />
                                        <Column
                                            dataField="knc"
                                            caption={formatMessage('knc')}
                                            alignment="center"
                                        />
                                    </DataGrid>
                                </div>
                            </div>}
                    </div>
                </div>
            </div>
        </TeacherLayout >
    )
}

export default memo(Evaluate);
