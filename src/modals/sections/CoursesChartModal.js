import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { GetFeedbackByTeacherClass, GetStatisticByTeacherClass } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"
import CustomPie from "../../components/customchar/CustomPie";
import CustomBar from "../../components/customchar/CustomBar";
import { TabPanel } from 'devextreme-react/tab-panel';
import List from 'devextreme-react/list';

const CoursesChartModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [studentStatistic, setStudentStatistic] = useState([])
    const [answerStatistic, setAnswerStatistic] = useState([])
    const [feedback, setFeedback] = useState([])

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSES_CHART_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const result = await GetStatisticByTeacherClass(data['classMongoId'], GetItem(JWT, 'local'));
                if (result.status) {
                    setStudentStatistic([{
                        'course': t('modal.course.chart.oneTwo'),
                        'value': result.data.student[0]
                    }, {
                        'course': t('modal.course.chart.twoThree'),
                        'value': result.data.student[1]
                    }, {
                        'course': t('modal.course.chart.threeFour'),
                        'value': result.data.student[2]
                    }, {
                        'course': t('modal.course.chart.fourFive'),
                        'value': result.data.student[3]
                    }])
                    setAnswerStatistic(result.data.answer)
                }
                else ToastError(result.data.message);

                const result1 = await GetFeedbackByTeacherClass(data['classMongoId'], GetItem(JWT, 'local'));
                if (result1.status) {
                    setFeedback(result1.data);
                }
                else ToastError(result1.data.message)
            }
        })();
    }, [open]);

    const onDestroy = () => {
        setData(null)
    }

    const renderListItem = (item) => {
        return (
            <div>{item.feedback}</div>
        );
    }

    const renderTitle = (data) => {
        return (
            <div>
                <p>{data.title}</p>
            </div>
        );
    }

    const renderItem = (content) => {
        if (content.count == 1) {
            return (
                <CustomPie
                    dataSource={content.data}
                    title={t('modal.course.chart.student')}
                    argumentField='course'
                    valueField='value'
                />
            )
        }
        else if (content.count == 2) {
            return (
                <CustomBar
                    dataSource={content.data}
                    text={t('modal.course.chart.answer')}
                    argumentField='count'
                    valueField='score'
                    nameField='count'
                />
            )
        }
        else {
            return (
                <List
                    dataSource={content.data}
                    height="100%"
                    itemRender={renderListItem}
                />
            )
        }
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${t('modal.course.title')}: ${data ? data.name : null}`}
            style={{ width: '50%' }}
            cancelTitle={t('button.close')}
        >
            <div style={{ width: '100%', minHeight: '400px' }}>
                <TabPanel
                    items={[{
                        'count': 1,
                        'title': t('modal.course.chart.student'),
                        'data': studentStatistic
                    }, {
                        'count': 2,
                        'title': t('modal.course.chart.answer'),
                        'data': answerStatistic
                    }, {
                        'count': 3,
                        'title': t('modal.course.chart.feedback'),
                        'data': feedback
                    }]}
                    itemTitleRender={renderTitle}
                    itemRender={renderItem}
                />
            </div>
        </BaseModal>
    )
}

export default memo(CoursesChartModal);
