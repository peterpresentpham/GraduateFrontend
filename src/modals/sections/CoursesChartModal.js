import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { GetAnswerByTeacher } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"
import CustomPie from "../../components/customchar/CustomPie";

const CoursesChartModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [statistic, setStatistic] = useState([])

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
                const result = await GetAnswerByTeacher(data['courseMongoId'], data['classMongoId'], GetItem(JWT, 'local'));
                if (result.status) {
                    let temp = [0, 0, 0, 0];
                    result.data.forEach(element => {
                        if (1 <= element && element < 2) temp[0] += 1;
                        else if (2 <= element && element < 3) temp[1] += 1;
                        else if (3 <= element && element < 4) temp[2] += 1;
                        else temp[3] += 1;
                    });
                    setStatistic([{
                        'course': t('modal.course.chart.oneTwo'),
                        'value': temp[0]
                    }, {
                        'course': t('modal.course.chart.twoThree'),
                        'value': temp[1]
                    }, {
                        'course': t('modal.course.chart.threeFour'),
                        'value': temp[2]
                    }, {
                        'course': t('modal.course.chart.fourFive'),
                        'value': temp[3]
                    }])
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
                <CustomPie
                    dataSource={statistic}
                    title={t('user.teacher.course.text')}
                    argumentField='course'
                    valueField='value'
                />
            </div>
        </BaseModal>
    )
}

export default memo(CoursesChartModal);
