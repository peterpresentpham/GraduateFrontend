import React, { memo } from "react";
import cx from 'classnames';
import SearchInput from "../../shared/input/SearchInput";
import * as styles from './AccuracyPublication.module.css';
import { useTranslation } from "react-i18next";

const AccuracyPublication = () => {
    const { t } = useTranslation();
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    return (
        <div className="box col-span-5 grid grid-rows-6 gap-4">
            <div className="box-wrapper row-span-1">
                <SearchInput options={searchOptions} />
            </div>
            <div className="row-span-5">
                <ul className={styles.uList}>
                    {/* {publications.map((element, index) => {
                        return (
                            <li className={styles.elementList}>
                            </li>
                        )
                    })} */}
                </ul>
            </div>
        </div>
    )
}

export default memo(AccuracyPublication);
