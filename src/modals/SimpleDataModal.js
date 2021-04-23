import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { isFunction } from 'lodash'
import ModalContext from "../contexts/ModalContext"
import BaseModal from "./BaseModal"

const SimpleDataModal = ({ event, title, onSubmit, children, style }) => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(event, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter, event])

    const onRealSubmit = async (data) => {
        setLoading(true)
        if (isFunction(onSubmit)) onSubmit(data);
        else console.log(data);
        setLoading(false)
        modalRef.current.handleClose()
    }

    const submitAction = (
        <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300"
            type="submit" onClick={() => onRealSubmit(data)}>
            {loading ? t("button.loading") : t('shared.accuracy')}
        </button>
    )

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={title}
            style={style}
        >
            {children}
        </BaseModal>
    )
}

export default memo(SimpleDataModal)
