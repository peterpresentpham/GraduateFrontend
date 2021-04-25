import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ReadonlyInput from '../../components/shared/input/ReadonlyInput'

const CoursesModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSES_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${t('modal.course.title')}: ${data ? data.name : null}`}
            style={{ width: '90%' }}
            cancelTitle={t('button.close')}
        >
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <ReadonlyInput
                        label={t("modal.course.name")}
                        className="col-span-2"
                        value={data.name}
                    />
                    <ReadonlyInput
                        label={t('modal.course.teacherName')}
                        className="col-span-2"
                        value={data.teacherName}
                    />
                    <ReadonlyInput
                        label={t("modal.course.courseId")}
                        className="col-span-2"
                        value={data.courseId}
                    />
                    <ReadonlyInput
                        label={t("modal.course.classId")}
                        className="col-span-2"
                        value={data.classId}
                    />
                    <ReadonlyInput
                        label={t("modal.course.semester")}
                        className="col-span-2"
                        value={data.semester}
                    />
                    <ReadonlyInput
                        label={t("modal.course.program")}
                        className="col-span-2"
                        value={data.program}
                    />
                </div> : null}

        </BaseModal>
    )
}

export default memo(CoursesModal);
