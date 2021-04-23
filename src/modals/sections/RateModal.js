import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import ReadonlyInput from '../../components/shared/input/ReadonlyInput'
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import DetailElement from "../../components/shared/DetailElement"
import { ACCURACY, EDIT_PUBLICATION, INACCURACY, JWT } from "../../constants/Common"
import { AccuracyAdminEdit } from "../../api/accuracies"
import { GetItem } from "../../Storages/ClientStorage"

const RateModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.RATE_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    const onSubmit = async (data, accuracyId, status) => {
        setLoading(true)
        
        setLoading(false)
        modalRef.current.handleClose()
    }

    const submitAction = (
        <>
            <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300"
                type="submit" onClick={() => onSubmit(ACCURACY, data['id'], data['publication_status'])}>
                {loading ? t("button.loading") : t('shared.send')}
            </button>
        </>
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
            title={'title'}
            style={{ width: '90%' }}
        >
        </BaseModal>
    )
}

export default memo(RateModal)
