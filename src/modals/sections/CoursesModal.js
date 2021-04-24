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
            title={'title'}
            style={{ width: '90%' }}
        >
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <ReadonlyInput
                        label={t("form.mainAuthor")}
                        className="col-span-4"
                        placeholder={t('form.enterMainAuthor')}
                        value={data.name}
                    />
                    <ReadonlyInput
                        label={t("form.mainAuthor")}
                        className="col-span-2"
                        placeholder={t('form.enterMainAuthor')}
                        value={data.courseId}
                    />
                    <ReadonlyInput
                        label={t("form.mainAuthor")}
                        className="col-span-2"
                        placeholder={t('form.enterMainAuthor')}
                        value={data.classId}
                    />
                    <ReadonlyInput
                        label={t("form.mainAuthor")}
                        className="col-span-2"
                        placeholder={t('form.enterMainAuthor')}
                        value={data.semester}
                    />
                    <ReadonlyInput
                        label={t("form.mainAuthor")}
                        className="col-span-2"
                        placeholder={t('form.enterMainAuthor')}
                        value={data.program}
                    />
                </div> : null}

        </BaseModal>
    )
}

export default memo(CoursesModal);
