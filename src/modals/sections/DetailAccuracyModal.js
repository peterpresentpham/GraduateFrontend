import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import ReadonlyInput from '../../components/shared/input/ReadonlyInput'
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import {
    SUCCESS_ACCURACY, EDIT_PUBLICATION, FAIL_ACCURACY,
    JWT, NEW_ACCURACY, EXIST_PUBLICATION
} from "../../constants/Common"
import { AccuracyAdminEdit } from "../../api/accuracies"
import { GetItem } from "../../Storages/ClientStorage"
import { useAccuracyDispatch } from "../../contexts/AccuracyContext"
import { AccuracyEvent } from "../../constants/ContextEvent"
import EditAccuracyDetail from "../../components/modal/EditAccuracyDetail"
import AccuracyDetail from "../../components/modal/AccuracyDetail"

const DetailAccuracyModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const accuracyDispatch = useAccuracyDispatch();
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.ADMIN_DETAIL_PUBLICATION, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    const onSubmit = async (data, accuracyId, status) => {
        setLoading(true)
        let res = ''
        if (status == EDIT_PUBLICATION) res = await AccuracyAdminEdit(data, accuracyId, GetItem(JWT, 'local'));
        if (res.status) {
            accuracyDispatch({
                'type': AccuracyEvent.ON_EDIT_ACCURACY,
                'payload': res.data
            })
        }
        setLoading(false)
        modalRef.current.handleClose()
    }

    const submitAction = (
        <>
            {data?.type == NEW_ACCURACY ? <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-green-700 border-green-700 text-white"
                type="submit" onClick={() => onSubmit(SUCCESS_ACCURACY, data['id'], data['type'])}>
                {loading ? t("button.loading") : t('shared.accuracy')}
            </button> : null}
            {data?.type == NEW_ACCURACY ? <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
                type="submit" onClick={() => onSubmit(FAIL_ACCURACY, data['id'], data['type'])}>
                {loading ? t("button.loading") : t('shared.inaccuracy')}
            </button> : null}
        </>
    )

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            cancelTitle={t('button.close')}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={t('user.admin.accuracy.title')}
            style={{ width: '90%' }}
        >
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <div className="col-span-4 relative">
                        <ReadonlyInput
                            label={t('user.admin.accuracy.user')}
                            value={data.user.username}
                            className="w-full"
                        />
                        <AccuracyPoint
                            className={'inline-block absolute right-1.5 bottom-2.5'}
                            status={data.type}
                        />
                    </div>

                    {data.type == EDIT_PUBLICATION &&
                        <EditAccuracyDetail
                            originData={data.publication}
                            editData={data.edit_publication}
                        />}
                    {data.type == NEW_ACCURACY &&
                        <AccuracyDetail />}
                    {data.type == EXIST_PUBLICATION &&
                        <AccuracyDetail />}
                </div> : null}
        </BaseModal>
    )
}

export default memo(DetailAccuracyModal)
