import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import cx from 'classnames'
import * as styles from './Publication.module.css'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"
import SearchInput from "../../shared/input/SearchInput"
import { JWT, LOADING_PUBLICATION, OK_PUBLICATION } from "../../../constants/Common"
import { DeletePublication, ProcessAccuracyPublication } from "../../../api/publication"
import { GetItem } from "../../../Storages/ClientStorage"
import { PublicationEvent } from "../../../constants/ContextEvent"
import { ToastError, ToastInfo } from "../../shared/CustomToast"
import { BiDetail } from 'react-icons/bi'
import { AiOutlineCheckCircle, AiFillDelete } from 'react-icons/ai'
import { BsArrowReturnLeft } from 'react-icons/bs'
import { Tooltip } from "@material-ui/core"
import AccuracyPoint from "../../shared/tooltip/AccuracyPoint"
import { usePublicationDispatch, usePublicationSelector } from "../../../contexts/PublicationContext"

const Publication = () => {
    const { t } = useTranslation();
    const publications = usePublicationSelector();
    const publicationDispatch = usePublicationDispatch();
    const { emitter } = useContext(ModalContext);

    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.PUBLICATION_MODAL, data)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL);

    const handleAccuracy = async (publicationId) => {
        const res = await ProcessAccuracyPublication(publicationId, GetItem(JWT, 'local'));
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data);
    }

    const onDeleteSubmit = (publicationId) => {
        DeletePublication(publicationId, GetItem(JWT, 'local')).then(res => {
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_DELETE_PUBLICATION,
                    'payload': {
                        'id': publicationId
                    }
                })
            }
        }).catch(error => ToastError(error));
    }

    const onReturnSubmit = () => {

    }

    const handleReturnAccuracy = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onReturnSubmit,
                'title': t('shared.message'),
                'subtitle': t('toasts.deletePublication')
            });
        }
    }

    const handleDelete = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onDeleteSubmit,
                'param': publication.id,
                'title': t('shared.message'),
                'subtitle': t('toasts.deletePublication')
            });
        }
    }


    return (
        <div className="box col-span-5 grid grid-rows-6 gap-4">
            <div className="box-wrapper row-span-1">
                <SearchInput options={searchOptions} />
                <button className={cx(styles.button, styles.greenButton, 'mt-4')}
                    onClick={() => handleAdd()}>
                    {`${t('button.add')} ${t('modal.publication.title')}`}
                </button>
            </div>
            <div className="row-span-5">
                <ul className={styles.uList}>
                    {publications?.map((element, index) => {
                        return (
                            <li className={styles.elementList}>
                                <div className="w-full text-grey-darkest">{`${index + 1}) ${element.title}`}</div>
                                <Tooltip title={t('shared.detail')} placement='top' arrow>
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handleEdit(element)}><BiDetail /></button>
                                </Tooltip>
                                {element.status == OK_PUBLICATION || element.status == LOADING_PUBLICATION ? null : <>
                                    <Tooltip title={t('shared.accuracy')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.redButton)}
                                            onClick={() => handleAccuracy(element.id)}><AiOutlineCheckCircle /></button>
                                    </Tooltip>
                                    <Tooltip title={t('shared.returnAccuracy')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.yellowButton)}
                                            onClick={() => handleReturnAccuracy(element)}><BsArrowReturnLeft /></button>
                                    </Tooltip>
                                </>}
                                {element.status != LOADING_PUBLICATION ?
                                    <Tooltip title={t('shared.delete')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.yellowButton, styles.toolButton)}
                                            onClick={() => handleDelete(element)}>
                                            <AiFillDelete />
                                        </button>
                                    </Tooltip> : null}
                                <AccuracyPoint className={'text-right inline-block'} status={element.status} />
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default memo(Publication);
