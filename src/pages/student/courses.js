import React, { memo, useContext, useEffect, useState } from 'react';
import ModalEvents from '../../constants/ModalEvents';
import { useClassDispatch, useClassSelector } from '../../contexts/ClassContext';
import ModalContext from '../../contexts/ModalContext';
import cx from 'classnames';
import * as styles from './student.module.css';
import { GetItem } from '../../Storages/ClientStorage';
import { JWT } from '../../constants/Common';
import { GetClassForStudent } from '../../api/classApi';
import { ClassEvent } from '../../constants/ContextEvent';
import { navigate } from "gatsby-link";
import StudentLayout from '../../components/shared/layout/StudentLayout';
import { formatMessage } from 'devextreme/localization';
import { DataGrid } from 'devextreme-react';
import { Column, Export, HeaderFilter, Paging, SearchPanel, Sorting } from 'devextreme-react/data-grid';
import ArrayStore from 'devextreme/data/array_store';
import { findIndex } from 'lodash';
import { Tooltip } from '@material-ui/core';
import { SiOpslevel } from 'react-icons/si';
import StudentEducationChart from '../../components/user/StudentEducationChart';
import { exportExcel } from '../../utils';

const Courses = () => {
    const courses = useClassSelector();
    const { emitter } = useContext(ModalContext)
    const classDispatch = useClassDispatch();
    const select = ['classMongoId', 'courseMongoId', 'name', 'program', 'courseId', 'classId', 'teacherName', 'teacherId',
        'tc', 'weight', 'processScore', 'finalScore', 'courseScore', 'manageId', 'semester', 'is_current']

    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const class_list = await GetClassForStudent(jwt);
                if (class_list.status) {
                    classDispatch({
                        'type': ClassEvent.INIT_CLASS,
                        'payload': class_list.data
                    })
                }
            }
            else navigate('/login')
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

    const courseScoreDisplay = (dataCell) => {
        const value = dataCell.value;
        if (value == null) return null;
        if (value < 4) return "F";
        if (value < 4.9) return "D";
        if (value < 5.4) return "D+";
        if (value < 6.4) return "C";
        if (value < 6.9) return "C+";
        if (value < 7.9) return "B";
        if (value < 8.4) return "B+";
        if (value < 9.4) return "A";
        return "A+";
    }

    const handleRate = (data) => emitter.emit(ModalEvents.RATE_MODAL, data);

    const rateDisplay = (manageId) => {
        const index = findIndex(courses, ['manageId', manageId]);

        return (
            <Tooltip title={formatMessage('rate')} placement='top' arrow>
                <button className={cx(styles.button, styles.greenButton)}
                    onClick={() => handleRate(courses[index])}><SiOpslevel /></button>
            </Tooltip>
        )
    }

    return (
        <StudentLayout>
            <div className="box m-5 col-span-5 grid grid-rows-6 gap-4 bg-primary-50" style={{ display: 'block' }}>
                <div>
                    <StudentEducationChart data={courses} />
                </div>
                <DataGrid
                    dataSource={{
                        store: new ArrayStore({
                            data: courses,
                            key: 'manageId'
                        }),
                        select: select
                    }}
                    showBorders={true}
                    focusedRowEnabled={true}
                    focusedRowKey={focusedRowKey}
                    autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                    onFocusedRowChanging={onFocusedRowChanging}
                    onFocusedRowChanged={onFocusedRowChanged}
                    onExporting={exportExcel}
                >
                    <Paging defaultPageSize={10} />
                    <SearchPanel visible={true} />
                    <Sorting mode="multiple" />
                    <HeaderFilter visible={true} allowSearch={true} />
                    <Column
                        dataField="semester"
                        caption={formatMessage('semester')}
                        defaultSortOrder="des"
                        width="10%"
                    />
                    <Column
                        dataField="name"
                        caption={formatMessage('nameCourse')}
                    />
                    <Column
                        dataField="courseId"
                        caption={formatMessage('courseId')}
                        width="15%"
                    />
                    <Column
                        dataField="classId"
                        caption={formatMessage('classId')}
                        width="15%"
                    />
                    <Column
                        dataField="tc"
                        caption={formatMessage('tc')}
                        dataType="number"
                        width="10%"
                    />
                    <Column
                        dataField="courseScore"
                        caption={formatMessage('courseScore')}
                        dataType="number"
                        cellRender={courseScoreDisplay}
                        width="10%"
                    />
                    <Export enabled={true} allowExportSelectedData={true} />
                </DataGrid>
                <div className="w-full border-2 border-gray-300 rounded-md mt-5 p-2" style={{ minHeight: '100px' }}>
                    {selectItem &&
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-gray-100 col-span-1 border-2 border-gray-100 rouded-md p-2">
                                <div>
                                    {`${formatMessage('nameCourse')}: `}
                                    <b className="text-red-800">{selectItem['name']}</b>
                                </div>
                                <div className="flex">
                                    <div>
                                        {`${formatMessage('courseId')}: `}
                                        <b className="text-red-800">{selectItem['courseId']}</b>
                                    </div>
                                    <div className="ml-5">
                                        {`${formatMessage('classId')}: `}
                                        <b className="text-red-800">{selectItem['classId']}</b>
                                    </div>
                                </div>
                                <div className="flex">
                                    <div>
                                        {`${formatMessage('tc')}: `}
                                        <b className="text-red-800">{selectItem['tc']}</b>
                                    </div>
                                    <div className="ml-5">
                                        {`${formatMessage('weight')}: `}
                                        <b className="text-red-800">{selectItem['weight']}</b>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-100 col-span-1 border-2 border-gray-100 rouded-md p-2 relative">
                                <div>
                                    {`${formatMessage('processScore')}: `}
                                    <b className="text-red-800">{selectItem['processScore']}</b>
                                </div>
                                <div>
                                    {`${formatMessage('finalScore')}: `}
                                    <b className="text-red-800">{selectItem['finalScore']}</b>
                                </div>
                                <div>
                                    {`${formatMessage('courseScore')}: `}
                                    <b className="text-red-800">{selectItem['courseScore']}</b>
                                </div>
                                {selectItem['is_current'] && (selectItem['finalScore'] >= 4 || selectItem['finalScore'] == undefined)
                                    && <div className="absolute top-0 right-0 p-2">
                                        {rateDisplay(selectItem['manageId'])}
                                    </div>}
                            </div>
                        </div>}
                </div>
            </div>
        </StudentLayout>
    )
}

export default memo(Courses);
