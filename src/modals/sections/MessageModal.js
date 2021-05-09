import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { isFunction } from 'lodash'
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"

const MessageModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(null)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.MESSAGE_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    const onRealSubmit = async () => {
        setLoading(true)
        const onSubmit = data['submit'];
        if (isFunction(onSubmit)) await onSubmit(data['param']);
        setLoading(false)
        modalRef.current.handleClose()
    }

    const submitAction = (
        <button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
            type="submit" onClick={() => onRealSubmit()}>
            {loading ? t("button.loading") : data?.submitButton ? data['submitButton'] : t('button.continue')}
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
            title={data?.title ? data.title : 'title'}
            style={{ width: '30%' }}
        >
            {data?.subtitle ?
                <div>{data.subtitle}</div> : null}
        </BaseModal>
    )
}

export default memo(MessageModal);
