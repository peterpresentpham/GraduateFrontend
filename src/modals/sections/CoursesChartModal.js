import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { GetStatisticByTeacherClass } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"
import CustomPie from "../../components/customchar/CustomPie";
import CustomBar from "../../components/customchar/CustomBar"

const CoursesChartModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [studentStatistic, setStudentStatistic] = useState([])
    const [answerStatistic, setAnswerStatistic] = useState([])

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
            }
        })();
    }, [open]);

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${t('modal.course.title')}: ${data ? data.name : null}`}
            style={{ width: '50%', maxHeight: '650px' }}
            cancelTitle={t('button.close')}
        >
            <div style={{ width: '100%', height: '300px' }}>
                {/* <CustomPie
                    dataSource={studentStatistic}
                    title={t('user.teacher.course.text')}
                    argumentField='course'
                    valueField='value'
                /> */}
                <CustomBar
                    dataSource={answerStatistic}
                    text={'123'}
                    subtitle={'321'}
                    argumentField='count'
                    valueField='score'
                    nameField='count'
                />
            </div>
        </BaseModal>
    )
}

export default memo(CoursesChartModal);
