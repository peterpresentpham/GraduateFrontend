import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import { useUserDispatch, useUserSelector } from "../../../contexts/UserContext"
import cx from 'classnames'
import * as styles from './Publication.module.css'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"
import SearchInput from "../../shared/input/SearchInput"
import { JWT, LOADING_PUBLICATION, OK_PUBLICATION } from "../../../constants/Common"
import { ProcessAccuracyPublication } from "../../../api/publication"
import { GetItem } from "../../../Storages/ClientStorage"
import { UserEvent } from "../../../constants/ContextEvent"
import { ToastError } from "../../shared/CustomToast"
import { BiDetail } from 'react-icons/bi'
import { AiOutlineCheckCircle, AiFillDelete } from 'react-icons/ai'
import { BsArrowReturnLeft } from 'react-icons/bs'
import { Tooltip } from "@material-ui/core"
import AccuracyPoint from "../../shared/tooltip/AccuracyPoint"

const Publication = () => {
    const { t } = useTranslation();
    const publications = useUserSelector('publication');
    const userDispatch = useUserDispatch();
    const { emitter } = useContext(ModalContext);

    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.PUBLICATION_MODAL, data)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL);

    const handleAccuracy = async (publicationId) => {
        const res = await ProcessAccuracyPublication(publicationId, GetItem(JWT, 'local'));
        if (res.status) {
            userDispatch({
                'type': UserEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data);
    }

    const handleReturnAccuracy = () => {

    }

    const handleDelete = (publicationId) => {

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
                    {publications.map((element, index) => {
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
                                            onClick={() => handleReturnAccuracy()}><BsArrowReturnLeft /></button>
                                    </Tooltip>
                                </>}
                                {element.status != LOADING_PUBLICATION ?
                                    <Tooltip title={t('shared.delete')} placement='top' arrow>
                                        <button className={cx(styles.button, styles.yellowButton, styles.toolButton)}
                                            onClick={() => handleDelete(element.id)}>
                                            <AiFillDelete />
                                            {/* <span class={id == element.id ? cx(styles.tooltiptext, "visible opacity-100") : cx(styles.tooltiptext, "invisible opacity-0")}>
                                                Tooltip text
                                            </span> */}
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
