import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import ReadonlyInput from '../../components/shared/input/ReadonlyInput'
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import DetailElement from "../../components/shared/DetailElement"
import { SUCCESS_ACCURACY, EDIT_PUBLICATION, FAIL_ACCURACY, JWT, NEW_ACCURACY } from "../../constants/Common"
import { AccuracyAdminEdit } from "../../api/accuracies"
import { GetItem } from "../../Storages/ClientStorage"
import { useAccuracyDispatch } from "../../contexts/AccuracyContext"
import { AccuracyEvent } from "../../constants/ContextEvent"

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

    const displayPublication = (publication) => (
        <>
            <DetailElement title={t('shared.title')} text={publication?.title} />
            <DetailElement title={t('user.teacher.publication.mainAuthor')} text={publication?.mainAuthor} />
            <DetailElement title={t('user.teacher.publication.authors')} text={publication?.authors} />
            <DetailElement title={t('user.teacher.publication.conference')} text={publication?.conference} />
            <DetailElement title={t('shared.date')} text={publication?.issuedDate} />
            <div class="grid grid-cols-12">
                <div class="px-4 py-2 font-semibold col-span-2">{t('shared.url')}</div>
                <a href={publication?.url} target="_blank" class="px-4 py-2 col-span-10">{publication?.url}</a>
            </div>
            <DetailElement title={t('shared.numberOfPage')} text={publication?.numberOfPage} />
            <DetailElement title={t('shared.typePublish')} text={publication?.typePublish} />
            <DetailElement title={t('shared.benefit')} text={publication?.benefit} />
        </>
    )

    const displayEditAccuracy = () => {
        return (
            <div className="col-span-4 grid grid-cols-2 gap-4">
                <div className="col-span-1 grid grid-rows-12 gap-2 bg-green-200">
                    <div className="row-span-1 text-center font-extrabold">{t('user.admin.accuracy.origin')}</div>
                    <div className="row-span-11">{displayPublication(data.publication)}</div>
                </div>
                <div className="col-span-1 grid grid-rows-12 gap-2 bg-red-200">
                    <div className="row-span-1 text-center font-extrabold">{t('user.admin.accuracy.edit')}</div>
                    <div className="row-span-11">{displayPublication(data.edit_publication)}</div>
                </div>
            </div>
        )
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
                    <ReadonlyInput
                        label={t('user.admin.accuracy.user')}
                        value={data.user.username}
                        className='col-span-3'
                    />
                    <div className='col-span-1 items-center'>
                        <AccuracyPoint className={'text-right inline-block'} status={data.type} />
                    </div>
                    {data.type == EDIT_PUBLICATION && displayEditAccuracy()}
                </div> : null}

        </BaseModal>
    )
}

export default memo(DetailAccuracyModal)
