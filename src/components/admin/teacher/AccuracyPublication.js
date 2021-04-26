import React, { memo, useContext } from "react";
import cx from 'classnames';
import SearchInput from "../../shared/input/SearchInput";
import { useAccuracySelector } from '../../../contexts/AccuracyContext';
import * as styles from './AccuracyPublication.module.css';
import { useTranslation } from "react-i18next";
import AccuracyPoint from "../../shared/tooltip/AccuracyPoint";
import { Tooltip } from "@material-ui/core";
import { BiDetail } from "react-icons/bi";
import ModalContext from "../../../contexts/ModalContext";
import ModalEvents from "../../../constants/ModalEvents";

const AccuracyPublication = () => {
    const { t } = useTranslation();
    const accuracyState = useAccuracySelector();
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleDetail = (data) => emitter.emit(ModalEvents.ADMIN_DETAIL_PUBLICATION, data);

    return (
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
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default memo(AccuracyPublication);
