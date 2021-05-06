import React, { memo, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import cx from 'classnames'
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import * as styles from './teacher.module.css';
import { Tooltip } from "@material-ui/core"
import { BiDetail } from "react-icons/bi"
import { AiOutlineAreaChart } from 'react-icons/ai'
import { GetItem } from "../../Storages/ClientStorage"
import { navigate } from 'gatsby-link';
import { JWT } from "../../constants/Common"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { GetAllSemesters } from "../../api/semester"
import { GetDetailByTeacherSemester } from "../../api/answer"
import { CheckBox, SelectBox } from "devextreme-react"
import CustomPie from "../../components/customchar/CustomPie"

const Courses = () => {
    const { t } = useTranslation();

    const [semesters, setSemesters] = useState([]);
    const [currentSemester, setCurrent] = useState(null);
    const [total, setTotal] = useState(0);
    const [visible, setVisible] = useState([]);
    const [statistic, setStatistic] = useState([]);
    const [data, setData] = useState([]);

    const { emitter } = useContext(ModalContext);

    const ChangedStatisticByVisible = () => {
        var len = visible.length;
        let temp = []
        for (var i = 0; i < len; i++) {
            if (!!visible[i]) temp = temp.concat(data[i]['statistic']);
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
            'course': t('modal.course.chart.oneTwo'),
            'value': temp_result[0]
        }, {
            'course': t('modal.course.chart.twoThree'),
            'value': temp_result[1]
        }, {
            'course': t('modal.course.chart.threeFour'),
            'value': temp_result[2]
        }, {
            'course': t('modal.course.chart.fourFive'),
            'value': temp_result[3]
        }]);
    }

    const ChangedStatisticBySemester = (data) => {
        let len = data.length;
        let _visible = new Array(len).fill(true);
        setVisible(_visible);
        let temp = []
        for (var i = 0; i < len; i++) {
            if (!!_visible[i]) temp = temp.concat(data[i]['statistic']);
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
            'course': t('modal.course.chart.oneTwo'),
            'value': temp_result[0]
        }, {
            'course': t('modal.course.chart.twoThree'),
            'value': temp_result[1]
        }, {
            'course': t('modal.course.chart.threeFour'),
            'value': temp_result[2]
        }, {
            'course': t('modal.course.chart.fourFive'),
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
                    else ToastError(t('toasts.fail'));
                }
            }
            else navigate('/login');
        })();
    }, []);

    useEffect(() => {
        if (data.length > 0) ChangedStatisticByVisible();
    }, [visible, data])

    const handleDetail = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data)
    const handleChartDisplay = (data) => emitter.emit(ModalEvents.COURSES_CHART_MODAL, data)

    const onCheckboxChanged = (e, index) => {
        let _visible = visible;
        _visible[index] = e.value;
        setVisible(_visible);
        ChangedStatisticByVisible();
    }

    const onValueChanged = async (data) => {
        const res = await GetDetailByTeacherSemester(data.value, GetItem(JWT, 'local'));
        if (res.status) {
            setCurrent(data.value);
            setVisible(new Array(res.data.length).fill(true));
            setData(res.data);
            ChangedStatisticBySemester(res.data);
        }
        else ToastError(t('toasts.fail'));
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                <div className="box-wrapper row-span-1">
                    <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1">
                            <div>{t('user.teacher.evaluate.course.total', { total: total })}</div>
                            <div>Options</div>
                            <div className="flex flex-col">
                                {semesters.length > 0 && currentSemester &&
                                    <SelectBox
                                        dataSource={semesters}
                                        onValueChanged={onValueChanged}
                                        displayExpr="title"
                                        valueExpr="title"
                                        defaultValue={currentSemester['title']}
                                    />}
                                {data?.map((element, index) => {
                                    return (
                                        <CheckBox
                                            defaultValue={true}
                                            text={element.class_info.name}
                                            onValueChanged={(e) => onCheckboxChanged(e, index)}
                                        />
                                    )
                                })}

                            </div>
                        </div>
                        <div className="col-span-2">
                            {total > 0 ?
                                <CustomPie
                                    dataSource={statistic}
                                    verticalAlignment="top"
                                    title={t('modal.course.chart.student')}
                                    argumentField='course'
                                    valueField='value'
                                /> :
                                <div>{t('user.teacher.evaluate.course.noChart')}</div>}
                        </div>
                    </div>

                </div>

                <div className="row-span-5">
                    <ul className={styles.uList}>
                        {data?.map((element, index) => (
                            <li className={styles.elementList}>
                                <div className="w-full text-grey-darkest">{`${index + 1}) ${element.class_info.name}`}</div>
                                <Tooltip title={t('shared.detail')} placement='top' arrow>
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handleDetail(element.class_info)}><BiDetail /></button>
                                </Tooltip>
                                <Tooltip title={t('shared.evaluate')} placement='top' arrow>
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handleChartDisplay(element.class_info)}><AiOutlineAreaChart /></button>
                                </Tooltip>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Courses);
