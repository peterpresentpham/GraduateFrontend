import React, { memo, useContext, useEffect, useState } from "react"
import cx from 'classnames'
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import * as styles from './teacher.module.css';
import { Tooltip } from "@material-ui/core"
import { BiListOl } from "react-icons/bi"
import { AiOutlineAreaChart } from 'react-icons/ai'
import { GetItem } from "../../Storages/ClientStorage"
import { navigate } from 'gatsby-link';
import { JWT } from "../../constants/Common"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { GetAllSemesters } from "../../api/semester"
import { GetDetailByTeacherSemester } from "../../api/answer"
import { CheckBox, DataGrid, SelectBox } from "devextreme-react"
import CustomPie from "../../components/customchar/CustomPie"
import CustomBar from "../../components/customchar/CustomBar"
import { Column, Export, HeaderFilter, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid";
import { useTranslation } from "react-i18next";
import ArrayStore from "devextreme/data/array_store";
import { exportExcel } from "../../utils";

const select = ['classMongoId', 'courseMongoId', 'name', 'program', 'classId', 'courseId', 'semester', 'is_current',
    'teacherName', 'teacherId', 'manageId', 'tc', 'weight']

const Courses = () => {
    const { t } = useTranslation();
    const [semesters, setSemesters] = useState([]);
    const [total, setTotal] = useState(0);
    const [visible, setVisible] = useState([]);
    const [statistic, setStatistic] = useState([]);
    const [answerStatistic, setAnswerStatistic] = useState([]);
    const [data, setData] = useState([]);
    const [selectItem, setSelectItem] = useState(null);

    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);

    const [isPieChart, setChart] = useState(true);

    const { emitter } = useContext(ModalContext);

    const ChangedStatisticByVisible = () => {
        var len = visible.length;

        // calculate answer statistic
        let answerTemp = null
        var countVisible = 0;
        for (var i = 0; i < len; i++) {
            if (!!visible[i]) {
                countVisible++;
                if (answerTemp == null) answerTemp = data[i]['answer_statistic'];
                else data[i]['answer_statistic'].forEach((element, index) => {
                    answerTemp[index]['score'] += element['score'];
                })
            }
        }
        answerTemp = answerTemp == null ? [] : answerTemp.map(element => {
            element['score'] = element['score'] / countVisible;
            return element;
        })
        setAnswerStatistic(answerTemp);

        // calculate student statistic
        let temp = []
        for (var i = 0; i < len; i++) {
            if (!!visible[i]) temp = temp.concat(data[i]['student_statistic']);
        }

        setTotal(temp.length);
        let temp_result = new Array(4).fill(0);
        temp.forEach(element => {
            if (element >= 1 && element < 2) temp_result[0] += 1;
            else if (element >= 2 && element < 3) temp_result[1] += 1;
            else if (element >= 3 && element < 4) temp_result[2] += 1;
            else temp_result[3] += 1;
        })
        setStatistic([{
            'course': t('oneTwo'),
            'value': temp_result[0]
        }, {
            'course': t('twoThree'),
            'value': temp_result[1]
        }, {
            'course': t('threeFour'),
            'value': temp_result[2]
        }, {
            'course': t('fourFive'),
            'value': temp_result[3]
        }]);
    }

    const ChangedStatisticBySemester = (data) => {
        setSelectItem(null);
        let len = data.length;
        let _visible = new Array(len).fill(true);
        let temp = []
        for (var i = 0; i < len; i++) {
            if (!!_visible[i]) temp = temp.concat(data[i]['student_statistic']);
        }
        setTotal(temp.length);
        if (temp.length == 0) {
            setStatistic([])
            return;
        }
        let temp_result = new Array(4).fill(0);
        temp.forEach(element => {
            if (element >= 1 && element < 2) temp_result[0] += 1;
            else if (element >= 2 && element < 3) temp_result[1] += 1;
            else if (element >= 3 && element < 4) temp_result[2] += 1;
            else temp_result[3] += 1;
        })
        setStatistic([{
            'course': t('oneTwo'),
            'value': temp_result[0]
        }, {
            'course': t('twoThree'),
            'value': temp_result[1]
        }, {
            'course': t('threeFour'),
            'value': temp_result[2]
        }, {
            'course': t('fourFive'),
            'value': temp_result[3]
        }]);
    }

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                let semester_list = await GetAllSemesters(jwt);
                if (semester_list.status) {
                    setSemesters(semester_list.data);
                    const class_list = await GetDetailByTeacherSemester(semester_list.data[0]['title'], jwt);
                    if (class_list.status) {
                        setVisible(new Array(class_list.data.length).fill(true));
                        setData(class_list.data);
                    }
                    else ToastError(t('fail'));
                }
            }
            else navigate('/login');
        })();
    }, []);

    useEffect(() => {
        if (data.length > 0) ChangedStatisticByVisible();
    }, [visible, data])

    const handleStudentList = (data) => emitter.emit(ModalEvents.STUDENT_LIST_COURSE, data)
    const handleChartDisplay = (data) => emitter.emit(ModalEvents.COURSES_CHART_MODAL, data)

    const onCheckboxChanged = (e, index) => {
        let _visible = visible;
        _visible[index] = e.value;
        setVisible(_visible);
        ChangedStatisticByVisible();
    }

    const onSemesterChanged = async (data) => {
        const res = await GetDetailByTeacherSemester(data.value, GetItem(JWT, 'local'));
        if (res.status) {
            setVisible(new Array(res.data.length).fill(true));
            setData(res.data);
            ChangedStatisticBySemester(res.data);
        }
        else ToastError(t('fail'));
    }

    const onTypeChartChanged = () => {
        setChart(!isPieChart);
    }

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
        <TeacherLayout className="box grid-rows-6 grid gap-2">
            <div className="box-wrapper row-span-1 mr-5">
                <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1 items-center mt-5">
                        <div className="mb-3">
                            {`${t('total')}: ${total}`}
                        </div>
                        <div className="flex flex-col">
                            <div className="grid grid-rows-2 gap2 border-gray-200 p-2 rounded-md border-2">
                                {semesters.length > 0 &&
                                    <div className="row-span-1 mx-4">
                                        <div className="mb-2">{t('semester')}</div>
                                        <hr className="h-1 text-gray-200" />
                                        <SelectBox
                                            dataSource={semesters}
                                            onValueChanged={(e) => onSemesterChanged(e)}
                                            displayExpr="title"
                                            valueExpr="title"
                                            defaultValue={semesters[0]['title']}
                                        />
                                    </div>
                                }
                                <div className="row-span-1 mx-4 mt-2">
                                    <div className="mb-2">{t('typeChart')}</div>
                                    <hr className="h-1 text-gray-200" />
                                    <SelectBox
                                        items={[t('studentCategory'), t('answerCategory')]}
                                        onValueChanged={(e) => onTypeChartChanged(e)}
                                        value={isPieChart ? t('studentCategory') : t('answerCategory')}
                                    />
                                </div>
                            </div>
                            <div className="mt-5 p-2 border-gray-200 rounded-md border-2">
                                <p>{t('course')}</p>
                                <hr className="h-1 text-gray-200" />
                                <div className="overflow-auto" style={{ maxHeight: '150px' }}>
                                    {data?.map((element, index) => {
                                        return (
                                            <CheckBox
                                                className="mt-1"
                                                defaultValue={true}
                                                text={element.class_info.name}
                                                onValueChanged={(e) => onCheckboxChanged(e, index)}
                                            />
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-2">
                        {isPieChart ?
                            <>
                                {total > 0 ?
                                    <CustomPie
                                        dataSource={statistic}
                                        verticalAlignment="top"
                                        title={t('studentCategory')}
                                        argumentField='course'
                                        valueField='value'
                                    /> :
                                    <div>{t('noData')}</div>}
                            </> :
                            <>
                                {answerStatistic == null || answerStatistic.length == 0 ?
                                    <div>{t('noData')}</div> :
                                    <CustomBar
                                        dataSource={answerStatistic}
                                        text={t('answerCategory')}
                                        argumentField='count'
                                        valueField='score'
                                        nameField='count'
                                    />}
                            </>
                        }
                    </div>
                </div>
            </div>
            <div className="row-span-5 mr-5">
                <DataGrid
                    dataSource={{
                        store: new ArrayStore({
                            data: data.map((element, index) => {
                                return element['class_info'];
                            }),
                            key: 'manageId'
                        }),
                        select: select
                    }}
                    focusedRowEnabled={true}
                    focusedRowKey={focusedRowKey}
                    autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                    onFocusedCellChanging={onFocusedRowChanging}
                    onFocusedCellChanged={onFocusedRowChanged}
                    onExporting={exportExcel}
                    showBorders={true}
                >
                    <Paging defaultPageSize={10} />
                    <SearchPanel visible={true} />
                    <Sorting mode="multiple" />
                    <HeaderFilter visible={true} allowSearch={true} />
                    <Column
                        dataField="semester"
                        caption={t('semester')}
                        defaultSortOrder="des"
                        width='10%'
                    />
                    <Column
                        dataField="name"
                        caption={t('nameCourse')}
                    />
                    <Column
                        dataField="courseId"
                        caption={t('courseId')}
                        width='15%'
                    />
                    <Column
                        dataField="classId"
                        caption={t('classId')}
                        width='15%'
                    />
                    <Column
                        dataField="tc"
                        caption={t('tc')}
                        dataType="number"
                        width='10%'
                    />
                    <Export enabled={true} allowExportSelectedData={true} />
                </DataGrid>
                <div className="w-full border-2 border-gray-300 rounded-md my-5 p-2" style={{ minHeight: '100px' }}>
                    {selectItem &&
                        <div className="grid bg-gray-100 border-2 border-gray-100 rounded-md p-2 flex">
                            <div className="ml-5">
                                <div>
                                    <div className="flex my-2">
                                        <div>
                                            {`${t('nameCourse')}: `}
                                            <b className="text-red-800">{selectItem['name']}</b>
                                        </div>
                                        <div>
                                            <Tooltip title={t('studentList')} placement='top' arrow>
                                                <button className={cx(styles.button, styles.greenButton)}
                                                    onClick={() => handleStudentList(selectItem)}>
                                                    <BiListOl />
                                                </button>
                                            </Tooltip>
                                            <Tooltip title={t('rate')} placement='top' arrow>
                                                <button className={cx(styles.button, styles.greenButton)}
                                                    onClick={() => handleChartDisplay(selectItem)}>
                                                    <AiOutlineAreaChart />
                                                </button>
                                            </Tooltip>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex my-2">
                                    <div>
                                        {`${t('courseId')}: `}
                                        <b className="text-red-800">{selectItem['courseId']}</b>
                                    </div>
                                    <div className="ml-5">
                                        {`${t('classId')}: `}
                                        <b className="text-red-800">{selectItem['classId']}</b>
                                    </div>
                                </div>
                                <div className="flex my-2">
                                    <div>
                                        {`${t('tc')}: `}
                                        <b className="text-red-800">{selectItem['tc']}</b>
                                    </div>
                                    <div className="ml-5">
                                        {`${t('weight')}: `}
                                        <b className="text-red-800">{selectItem['weight']}</b>
                                    </div>
                                </div>
                            </div>
                        </div>}
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Courses);
