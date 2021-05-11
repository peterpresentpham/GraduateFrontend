import cx from 'classnames'
import { isArray } from 'lodash'
import * as styles from './teacher.module.css'
import React, { memo, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { navigate } from "gatsby-link"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import { PublicationEvent } from "../../constants/ContextEvent"
import { ToastError, ToastInfo } from "../../components/shared/CustomToast"
import { BiDetail } from 'react-icons/bi'
import { AiOutlineCheckCircle, AiFillDelete } from 'react-icons/ai'
import { BsArrowReturnLeft } from 'react-icons/bs'
import { FcApproval } from 'react-icons/fc'
import { Tooltip } from "@material-ui/core"
import SearchInput from "../../components/shared/input/SearchInput"
import { EDIT_PUBLICATION, INACCURACY_PUBLICATION, JWT, LOADING_PUBLICATION, NEW_PUBLICATION, OK_PUBLICATION, PENDING_PUBLICATION } from "../../constants/Common"
import { DeletePublication, GetPublicationByTeacher, PermitAccuracyPublication, ProcessAccuracyPublication, ReturnAccuracyPublication } from "../../api/publication"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { usePublicationDispatch, usePublicationSelector } from "../../contexts/PublicationContext"
import CustomPie from '../../components/customchar/CustomPie'


const Publication = () => {
    const { t } = useTranslation();
    const publications = usePublicationSelector();
    const publicationDispatch = usePublicationDispatch();
    const { emitter } = useContext(ModalContext);
    const [statistic, setStatistic] = useState([0, 0, 0, 0, 0, 0]);
    const [isShow, setShow] = useState(true);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const publications = await GetPublicationByTeacher(jwt);
                if (publications.status) {
                    publicationDispatch({
                        'type': PublicationEvent.INIT_PUBLICATION,
                        'payload': publications.data
                    })
                }
            }
            else navigate('/login');
        })();
    }, []);

    useEffect(() => {
        if (isArray(publications)) {
            let temp = [0, 0, 0, 0, 0, 0, 0]
            publications.forEach(element => {
                if (element.status == OK_PUBLICATION) temp[0] += 1;
                else if (element.status == LOADING_PUBLICATION) temp[1] += 1;
                else if (element.status == EDIT_PUBLICATION) temp[2] += 1;
                else if (element.status == INACCURACY_PUBLICATION) temp[3] += 1;
                else if (element.status == NEW_PUBLICATION) temp[4] += 1;
                else if (element.status == PENDING_PUBLICATION) temp[5] += 1;
                else temp[6] += 1;
            })
            if (temp[0] + temp[1] + temp[2] + temp[3] + temp[4] + temp[5] + temp[6] === 0) setShow(false);
            else setShow(true);
            setStatistic([{
                publication: t('user.teacher.publication.status.ok'),
                value: temp[0]
            }, {
                publication: t('user.teacher.publication.status.loading'),
                value: temp[1]
            }, {
                publication: t('user.teacher.publication.status.edit'),
                value: temp[2]
            }, {
                publication: t('user.teacher.publication.status.inaccuracy'),
                value: temp[3]
            }, {
                publication: t('user.teacher.publication.status.new'),
                value: temp[4]
            }, {
                publication: t('user.teacher.publication.status.pending'),
                value: temp[5]
            }, {
                publication: t('user.teacher.publication.status.exist'),
                value: temp[6]
            }])
        }
    }, [publications])

    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.PUBLICATION_MODAL, data)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL);

    // Execute accuracy publication process, it send message to admin to accuracy change
    const handleAccuracy = async (publicationId) => {
        const res = await ProcessAccuracyPublication(publicationId, GetItem(JWT, 'local'));
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data.message);
    }

    // Execute delete publication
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

    // Execute return the accuracy publication
    const onReturnSubmit = async (publicationId) => {
        ReturnAccuracyPublication(publicationId, GetItem(JWT, 'local')).then(res => {
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_EDIT_PUBLICATION,
                    'payload': res.data
                })
            }
        }).catch(error => ToastError(error))
    }

    // Display message modal to user choose cancel or submit return accuracy publication
    const handleReturnAccuracy = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onReturnSubmit,
                'title': t('shared.message'),
                'param': publication.id,
                'subtitle': t('toasts.returnPublication', { submit: t('button.continue'), cancel: t("button.cancel") })
            });
        }
    }

    // Display message modal to user choose cancel or delete publication
    const handleDelete = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onDeleteSubmit,
                'param': publication.id,
                'title': t('shared.message'),
                'subtitle': t('toasts.deletePublication', { submit: t('button.continue'), cancel: t("button.cancel") })
            });
        }
    }

    // Permit accuracy publication which admin accuracy
    const handlePermit = async (publication) => {
        const res = await PermitAccuracyPublication(publication.id, GetItem(JWT, 'local'))
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data.message);
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                <div className="box-wrapper row-span-1">
                    <SearchInput options={searchOptions} />
                    {isShow > 0 ?
                        <CustomPie
                            dataSource={statistic}
                            title={t('user.teacher.publication.title')}
                            argumentField='publication'
                            valueField='value'
                        /> :
                        <div>khong co</div>}

                </div>
                <div className="row-span-5">
                    <button className={cx(styles.button, styles.greenButton, 'mt-4')}
                        onClick={() => handleAdd()}>
                        {`${t('button.add')} ${t('modal.publication.title')}`}
                    </button>
                    <ul className={styles.uList}>
                        {publications?.map((element, index) => {
                            return (
                                <li className={styles.elementList}>
                                    <div className="w-full text-grey-darkest">{`${index + 1}) ${element.title}`}</div>
                                    {element.status == PENDING_PUBLICATION ?
                                        <Tooltip title={t('shared.permit')}>
                                            <button className={cx(styles.button, styles.greenButton)}
                                                onClick={() => handlePermit(element)}><FcApproval /></button>
                                        </Tooltip> : <>
                                            <Tooltip title={t('shared.detail')} placement='top' arrow>
                                                <button className={cx(styles.button, styles.greenButton)}
                                                    onClick={() => handleEdit(element)}><BiDetail /></button>
                                            </Tooltip>
                                            {element.status == OK_PUBLICATION || element.status == LOADING_PUBLICATION ? null : <>
                                                <Tooltip title={t('shared.accuracy')} placement='top' arrow>
                                                    <button className={cx(styles.button, styles.redButton)}
                                                        onClick={() => handleAccuracy(element.id)}><AiOutlineCheckCircle /></button>
                                                </Tooltip>
                                            </>}
                                            {element.status == EDIT_PUBLICATION ? <>
                                                <Tooltip title={t('shared.returnAccuracy')} placement='top' arrow>
                                                    <button className={cx(styles.button, styles.yellowButton)}
                                                        onClick={() => handleReturnAccuracy(element)}><BsArrowReturnLeft /></button>
                                                </Tooltip>
                                            </> : null}
                                            {element.status != LOADING_PUBLICATION ?
                                                <Tooltip title={t('shared.delete')} placement='top' arrow>
                                                    <button className={cx(styles.button, styles.yellowButton, styles.toolButton)}
                                                        onClick={() => handleDelete(element)}>
                                                        <AiFillDelete />
                                                    </button>
                                                </Tooltip> : null}
                                        </>}
                                    <AccuracyPoint className={'text-right inline-block'} status={element.status} />
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </TeacherLayout >
    )
}

export default memo(Publication);
