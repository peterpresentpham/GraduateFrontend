import { formatMessage } from "devextreme/localization";
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetQuestionByCourse } from "../../api/question";
import { ToastError } from "../../components/shared/CustomToast";
import { JWT } from "../../constants/Common";
import ModalEvents from "../../constants/ModalEvents";
import ModalContext from "../../contexts/ModalContext";
import { GetItem } from "../../Storages/ClientStorage";
import BaseModal from "../BaseModal"

const CourseFormModal = () => {
    const modalRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [question, setQuestion] = useState([]);

    const { t } = useTranslation();

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSE_FORM_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const res = await GetQuestionByCourse(data['id'], GetItem(JWT, 'local'));
                if (res.status) setQuestion(res.data.question);
                else ToastError(t('fail'));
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
            title={`${formatMessage('course')}: ${data ? data.name : null}`}
            style={{ width: '80%' }}
        >
            <div>{question.length}</div>
        </BaseModal>
    )
}

export default memo(CourseFormModal);
