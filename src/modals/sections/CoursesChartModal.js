import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { GetAnswerByTeacher } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"

const CoursesChartModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [statistic, setStatistic] = useState(null)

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
                const result = await GetAnswerByTeacher(data.courseId, data.classId, GetItem(JWT, 'local'));
                if (result.status) {
                    setStatistic(result.data);
                }
                else ToastError('không thể  tải dữ liệu');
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
            // title={`${t('modal.course.title')}: ${data ? data.name : null}`}
            style={{ width: '90%' }}
            cancelTitle={t('button.close')}
        >

        </BaseModal>
    )
}

export default memo(CoursesChartModal);
