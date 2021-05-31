import { formatMessage } from "devextreme/localization";
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import ModalEvents from "../../constants/ModalEvents";
import ModalContext from "../../contexts/ModalContext";
import BaseModal from "../BaseModal"

const CourseFormModal = () => {
    const modalRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)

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
            style={{ width: '50%' }}
        >
            <div>1234</div>
        </BaseModal>
    )
}

export default memo(CourseFormModal);
