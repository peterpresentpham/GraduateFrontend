import React, { memo, useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import cx from 'classnames'
import { isArray } from 'lodash'
import * as styles from './Publication.module.css'
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import SearchInput from "../../components/shared/input/SearchInput"
import { EDIT_PUBLICATION, INACCURACY_PUBLICATION, JWT, LOADING_PUBLICATION, NEW_PUBLICATION, OK_PUBLICATION } from "../../constants/Common"
import { DeletePublication, GetPublicationByTeacher, ProcessAccuracyPublication, ReturnAccuracyPublication } from "../../api/publication"
import { GetItem } from "../../Storages/ClientStorage"
import { PublicationEvent } from "../../constants/ContextEvent"
import { ToastError, ToastInfo } from "../../components/shared/CustomToast"
import { BiDetail } from 'react-icons/bi'
import { AiOutlineCheckCircle, AiFillDelete } from 'react-icons/ai'
import { BsArrowReturnLeft } from 'react-icons/bs'
import { Tooltip } from "@material-ui/core"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { usePublicationDispatch, usePublicationSelector } from "../../contexts/PublicationContext"
import { Doughnut } from 'react-chartjs-2'
import { Colors } from '../../constants/Colors'
import { navigate } from "gatsby-link"
import Layout from "../../components/shared/layout/Layout"
import Sidebar from "../../components/sidebar/teacher/Sidebar"

const Publication = () => {
    const { t } = useTranslation();
    const publications = usePublicationSelector();
    const publicationDispatch = usePublicationDispatch();
    const { emitter } = useContext(ModalContext);
    const [statistic, setStatistic] = useState([0, 0, 0, 0, 0, 0]);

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
            let temp = [0, 0, 0, 0, 0, 0]
            publications.forEach(element => {
                if (element.status == OK_PUBLICATION) temp[0] += 1;
                else if (element.status == LOADING_PUBLICATION) temp[1] += 1;
                else if (element.status == EDIT_PUBLICATION) temp[2] += 1;
                else if (element.status == INACCURACY_PUBLICATION) temp[3] += 1;
                else if (element.status == NEW_PUBLICATION) temp[4] += 1;
                else temp[5] += 1;
            })
            setStatistic(temp);
        }
    }, [publications])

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

    const onReturnSubmit = (publicationId) => {
        ReturnAccuracyPublication(publicationId, GetItem(JWT, 'local')).then(res => {
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_EDIT_PUBLICATION,
                    'payload': res.data
                })
            }
        }).catch(error => ToastError(error))
    }

    const handleReturnAccuracy = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(t('user.teacher.publication.message.loading'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onReturnSubmit,
                'title': t('shared.message'),
                'subtitle': t('toasts.returnPublication', { submit: t('button.continue'), cancel: t("button.cancel") })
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
                'subtitle': t('toasts.deletePublication', { submit: t('button.continue'), cancel: t("button.cancel") })
            });
        }
    }


    return (
        <Layout>
            <Sidebar />
            <div className="box col-span-5 grid grid-rows-6 gap-4 inline">
                <div className="box-wrapper row-span-1">
                    <SearchInput options={searchOptions} />
                </div>
                <div style={{ width: '100%' }} className="inline-block row-span-1">
                    <Doughnut
                        data={{
                            labels: [
                                t('user.teacher.publication.status.ok'),
                                t('user.teacher.publication.status.loading'),
                                t('user.teacher.publication.status.edit'),
                                t('user.teacher.publication.status.inaccuracy'),
                                t('user.teacher.publication.status.new'),
                                t('user.teacher.publication.status.exist')
                            ],
                            datasets: [{
                                data: statistic,
                                label: '# of Votes',
                                backgroundColor: Colors,
                                borderColor: Colors,
                                borderWidth: 1,
                            }]
                        }}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            title: {
                                display: true,
                                text: 'Average Rainfall per month',
                                fontSize: 20
                            },
                            legend: {
                                display: true,
                                position: 'right'
                            }
                        }} />
                </div>

                <div className="row-span-4">
                    <button className={cx(styles.button, styles.greenButton, 'mt-4')}
                        onClick={() => handleAdd()}>
                        {`${t('button.add')} ${t('modal.publication.title')}`}
                    </button>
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
                                    <AccuracyPoint className={'text-right inline-block'} status={element.status} />
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </Layout>
    )
}

export default memo(Publication);
