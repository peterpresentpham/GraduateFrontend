import React, { memo, useContext, useEffect, useState } from "react"
import cx from 'classnames'
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import * as styles from './teacher.module.css';
import { Tooltip } from "@material-ui/core"
import { BiDetail, BiListOl } from "react-icons/bi"
import { AiOutlineAreaChart } from 'react-icons/ai'
import { GetItem } from "../../Storages/ClientStorage"
import { navigate } from 'gatsby-link';
import { JWT } from "../../constants/Common"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { GetAllSemesters } from "../../api/semester"
import { GetDetailByTeacherSemester } from "../../api/answer"
import { CheckBox, SelectBox } from "devextreme-react"
import CustomPie from "../../components/customchar/CustomPie"
import CustomBar from "../../components/customchar/CustomBar"
import { formatMessage } from "devextreme/localization"

const Courses = () => {
    const [semesters, setSemesters] = useState([]);
    const [currentSemester, setCurrent] = useState(null);
    const [total, setTotal] = useState(0);
    const [visible, setVisible] = useState([]);
    const [statistic, setStatistic] = useState([]);
    const [answerStatistic, setAnswerStatistic] = useState([]);
    const [data, setData] = useState([]);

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
            'course': formatMessage('oneTwo'),
            'value': temp_result[0]
        }, {
            'course': formatMessage('twoThree'),
            'value': temp_result[1]
        }, {
            'course': formatMessage('threeFour'),
            'value': temp_result[2]
        }, {
            'course': formatMessage('fourFive'),
            'value': temp_result[3]
        }]);
    }

    const ChangedStatisticBySemester = (data) => {
        let len = data.length;
        let _visible = new Array(len).fill(true);
        setVisible(_visible);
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
            'course': formatMessage('oneTwo'),
            'value': temp_result[0]
        }, {
            'course': formatMessage('twoThree'),
            'value': temp_result[1]
        }, {
            'course': formatMessage('threeFour'),
            'value': temp_result[2]
        }, {
            'course': formatMessage('fourFive'),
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
                    setCurrent(semester_list.data[0]);
                    const class_list = await GetDetailByTeacherSemester(semester_list.data[0]['title'], jwt);
                    if (class_list.status) {
                        setVisible(new Array(class_list.data.length).fill(true));
                        setData(class_list.data);
                    }
                    else ToastError(formatMessage('fail'));
                }
            }
            else navigate('/login');
        })();
    }, []);

    useEffect(() => {
        if (data.length > 0) ChangedStatisticByVisible();
    }, [visible, data])

    const handleStudentList = (data) => emitter.emit(ModalEvents.STUDENT_LIST_COURSE, data)
    const handleDetail = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data)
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
            setCurrent(data.value);
            setVisible(new Array(res.data.length).fill(true));
            setData(res.data);
            ChangedStatisticBySemester(res.data);
        }
        else ToastError(formatMessage('fail'));
    }

    const onTypeChartChanged = () => {
        setChart(!isPieChart);
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                <div className="box-wrapper row-span-1">
                    <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1 items-center mt-5">
                            <div className="mb-3">
                                {`${formatMessage('total')}: ${total}`}
                            </div>
                            <div className="flex flex-col">
                                <div className="grid grid-rows-2 gap2 border-gray-200 p-2 rounded-md border-2">
                                    {semesters.length > 0 && currentSemester &&
                                        <div className="row-span-1 mx-4">
                                            <div className="mb-2">{formatMessage('semester')}</div>
                                            <SelectBox
                                                dataSource={semesters}
                                                onValueChanged={onSemesterChanged}
                                                displayExpr="title"
                                                valueExpr="title"
                                                defaultValue={currentSemester['title']}
                                            />
                                        </div>
                                    }
                                    <div className="row-span-1 mx-4 mt-2">
                                        <div className="mb-2">{formatMessage('typeChart')}</div>
                                        <SelectBox
                                            items={[formatMessage('studentCategory'), formatMessage('answerCategory')]}
                                            onValueChanged={onTypeChartChanged}
                                            value={isPieChart ? formatMessage('studentCategory') : formatMessage('answerCategory')}
                                        />
                                    </div>
                                </div>
                                <div className="mt-5 p-2 border-gray-200 rounded-md border-2">
                                    <p>{formatMessage('course')}</p>
                                    <hr className="w-1 text-gray-200" />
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
                        <div className="col-span-2">
                            {isPieChart ?
                                <>
                                    {total > 0 ?
                                        <CustomPie
                                            dataSource={statistic}
                                            verticalAlignment="top"
                                            title={formatMessage('studentcategory')}
                                            argumentField='course'
                                            valueField='value'
                                        /> :
                                        <div>{formatMessage('noData')}</div>}
                                </>
                                :
                                <>
                                    {answerStatistic == null || answerStatistic.length == 0 ?
                                        <div>{formatMessage('noData')}</div> :
                                        <CustomBar
                                            dataSource={answerStatistic}
                                            text={formatMessage('answerCategory')}
                                            argumentField='count'
                                            valueField='score'
                                            nameField='count'
                                        />}
                                </>
                            }
                        </div>
                    </div>

                </div>

                <div className="row-span-5">
                    <ul className={styles.uList}>
                        {data != undefined && data.length > 0 ?
                            data.map((element, index) => (
                                <li className={styles.elementList}>
                                    <div className="w-full text-grey-darkest">{`${index + 1}) ${element.class_info.name}`}</div>
                                    <Tooltip title={formatMessage('studentList')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.greenButton)}
                                            onClick={() => handleStudentList(element.class_info)}><BiListOl /></button>
                                    </Tooltip>
                                    <Tooltip title={formatMessage('detail')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.greenButton)}
                                            onClick={() => handleDetail(element.class_info)}><BiDetail /></button>
                                    </Tooltip>
                                    <Tooltip title={formatMessage('evaluate')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.greenButton)}
                                            onClick={() => handleChartDisplay(element.class_info)}><AiOutlineAreaChart /></button>
                                    </Tooltip>
                                </li>
                            )) :
                            <div>
                                {formatMessage('noData')}
                            </div>}
                    </ul>
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Courses);
