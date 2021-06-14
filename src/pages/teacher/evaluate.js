import DataGrid, { Column, Export, Paging, Sorting, Summary, TotalItem } from "devextreme-react/data-grid"
import React, { memo, useEffect, useState } from "react"
import { GetEvaluateByTeacher } from "../../api/evaluate";
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { EVALUATE, JWT } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import { formatMessage } from "devextreme/localization";
import ArrayStore from "devextreme/data/array_store";
import { exportExcel, Round, onFocusedRowChanging } from "../../utils";
import * as styles from './teacher.module.css';
import cx from 'classnames'
import TeacherEvaluateChart from "../../components/user/TeacherEvaluateChart";

const select = ['workResult', 'attitude', 'research', 'compliance', 'cooperate', 'serve', 'course', 'course_apartment', 'result_student',
    'research_raw', 'semester_id', 'semester_title']

const Evaluate = () => {
    const [evaluate, setEvaluate] = useState([]);
    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

    useEffect(() => {
        (async () => {
            const res = await GetEvaluateByTeacher(GetItem(JWT, 'local'));
            if (res.status) {
                const data = res.data;
                const tempArray = data.map((element, index) => {
                    debugger
                    element['course'] = Round(0.3 * element['course_apartment'] + 1.4 * element['result_student'], 2);
                    element['compliance'] = Round(0.3 * element['compliance'] + 1.4 * element['result_student'], 2);
                    element['research'] = 0;
                    element['research_raw'].forEach((element1, index1) => {
                        element['research'] += element1['knc'];
                    })
                    element['research'] = Round(element['research'], 2);
                    element['workResult'] = Round((element['research'] + element['course'] + element['serve']) / 3, 2);
                    element['attitude'] = Round((element['result_student'] + element['compliance'] + element['cooperate']) / 3, 2);
                    return element;
                })
                setEvaluate(tempArray);
            }
            else ToastError(formatMessage('fail'));
        })();
    }, []);

    const onFocusedRowChanged = (e) => {
        const dataRow = e.row && e.row.data;
        setSelectItem(dataRow);
        setFocusedRowKey(e.component.option('focusedRowKey'));
    }

    const calculateTotalCellValue = (data) => {
        const total = data['workResult'] + data['attitude'];
        return Round(total, 2);
    }

    return (
        <TeacherLayout className="box grid grid-rows-6 gap-2" page={EVALUATE}>
            <div className="my-5">
                <TeacherEvaluateChart data={evaluate} />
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
                    onExporting={e => exportExcel(e, 'evaluate')}
                >
                    <Export enabled={true} allowExportSelectedData={true} />
                    <Paging defaultPageSize={10} />
                    <Sorting mode="multiple" />
                    <Column
                        dataField="semester_title"
                        caption={formatMessage('semester')}
                        format="string"
                        alignment="center"
                    />
                    <Column
                        caption={formatMessage('total')}
                        calculateCellValue={calculateTotalCellValue}
                        alignment="center"
                    />
                    <Column caption={formatMessage('standard')} alignment="center">
                        <Column
                            dataField="workResult"
                            caption={formatMessage('workResult')}
                            alignment="center"
                        />
                        <Column
                            dataField="attitude"
                            caption={formatMessage('attitude')}
                            alignment="center"
                        />
                    </Column>
                </DataGrid>
                <div className="w-full border-2 border-gray-300 rounded-md my-5 p-2" style={{ minHeight: '100px' }}>
                    {selectItem &&
                        <div className="grid flex">
                            <div className={cx('justify-center', styles.detailSection)}>
                                <div>
                                    {`${formatMessage('conscientious')}: `}
                                    <b className="text-red-800">{`${selectItem['result_student'] * 2} / 10`}</b>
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
                                    {`${formatMessage('result_student')}: `}
                                    <b className="text-red-800">{`${selectItem['result_student']} / 5`}</b>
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
                                        width="85%"
                                    />
                                    <Column
                                        dataField="knc"
                                        caption={formatMessage('knc')}
                                        alignment="right"
                                    />
                                    <Summary>
                                        <TotalItem
                                            column="knc"
                                            summaryType="sum"
                                        />
                                    </Summary>
                                </DataGrid>
                            </div>
                        </div>}
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Evaluate);
