import React, { memo, useContext, useEffect } from "react";
import cx from 'classnames';
import SearchInput from "../../../components/shared/input/SearchInput";
import { useAccuracyDispatch, useAccuracySelector } from '../../../contexts/AccuracyContext';
import * as styles from './publication.module.css';
import { useTranslation } from "react-i18next";
import AccuracyPoint from "../../../components/shared/tooltip/AccuracyPoint";
import { Tooltip } from "@material-ui/core";
import { BiDetail } from "react-icons/bi";
import ModalEvents from "../../../constants/ModalEvents";
import ModalContext from "../../../contexts/ModalContext";
import Layout from "../../../components/shared/layout/Layout";
import TeacherLeftSidebar from '../../../components/sidebar/admin/TeacherLeftSidebar';
import { GetItem } from "../../../Storages/ClientStorage";
import { JWT } from "../../../constants/Common";
import { GetListAccuracies } from "../../../api/accuracies";
import { AccuracyEvent } from "../../../constants/ContextEvent";
import TopSidebar from '../../../components/sidebar/admin/TopSidebar';

const publication = () => {
    const { t } = useTranslation();
    const accuracyState = useAccuracySelector();
    const accuracyDispatch = useAccuracyDispatch();
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const accuracies = await GetListAccuracies(jwt);
                if (accuracies.status) {
                    accuracyDispatch({
                        'type': AccuracyEvent.INIT_ACCURACY,
                        'payload': accuracies.data
                    })
                }
            }
        })();
    }, []);

    const handleDetail = (data) => emitter.emit(ModalEvents.ADMIN_DETAIL_PUBLICATION, data);

    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="box col-span-5 grid grid-rows-6 gap-4">
                    <div className="box-wrapper row-span-1">
                        <SearchInput options={searchOptions} />
                    </div>
                    <div className="row-span-5">
                        <ul className={styles.uList}>
                            {accuracyState?.map((element, index) => {
                                console.log(accuracyState);
                                return (
                                    <li className={styles.elementList}>
                                        <div className="grid grid-rows-3 gap-4 w-full">
                                            <div className="row-span-1 flex">
                                                <div className="text-grey-darkest w-full">{`${index + 1}) ${element.publication.title}`}</div>
                                                <AccuracyPoint className={'text-right inline-block'} status={element.publication_status} />
                                            </div>
                                            <div className="row-span-1 grid grid-cols-2 gap-4">
                                                <div className="col-span-1 flex">
                                                    <label className="pr-3 font-semibold">nguoi thuc hien</label>
                                                    <div className="text-grey-darkest">{element.user.username}</div>
                                                </div>
                                                <div className="col-span-1 flex">
                                                    <label className="pr-3 font-semibold">thoi gian thuc hien</label>
                                                    <div className="text-grey-darkest">{element['create_at']}</div>
                                                </div>
                                            </div>
                                            <div className="row-span-1">
                                                <Tooltip title={t('shared.detail')} placement='top' arrow>
                                                    <button className={cx(styles.button, styles.greenButton)}
                                                        onClick={() => handleDetail(element)}><BiDetail /></button>
                                                </Tooltip>
                                            </div>
                                        </div>
                                    </li>)
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default memo(publication);
