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
        let isAccuracy = data == ACCURACY ? true : false;
        if (status == EDIT_PUBLICATION) res = await AccuracyAdminEdit(isAccuracy, accuracyId, GetItem(JWT, 'local'));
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
            <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300"
                type="submit" onClick={() => onSubmit(ACCURACY, data['id'], data['publication_status'])}>
                {loading ? t("button.loading") : t('shared.accuracy')}
            </button>
            <button className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300"
                type="submit" onClick={() => onSubmit(INACCURACY, data['id'], data['publication_status'])}>
                {loading ? t("button.loading") : t('shared.inaccuracy')}
            </button>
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
        console.log(data);
        return (
            <div className="col-span-4 grid grid-cols-2 gap-4">
                <div className="col-span-1">{displayPublication(data.publication)}</div>
                <div className="col-span-1">{displayPublication(data.edit_publication)}</div>
            </div>
        )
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
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <ReadonlyInput
                        label={'nguoi thuc hien'}
                        value={data.user.username}
                        className='col-span-3'
                    />
                    <div className='col-span-1 items-center'>
                        <AccuracyPoint className={'text-right inline-block'} status={data.publication_status} />
                    </div>
                    {displayEditAccuracy()}
                </div> : null}

        </BaseModal>
    )
}

export default memo(DetailAccuracyModal)
