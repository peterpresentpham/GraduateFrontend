import { Tooltip } from '@material-ui/core';
import React, { memo, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { BiDetail } from 'react-icons/bi';
import { SiOpslevel } from 'react-icons/si';
import ModalEvents from '../../../constants/ModalEvents';
import { useClassSelector } from '../../../contexts/ClassContext';
import ModalContext from '../../../contexts/ModalContext';
import SearchInput from '../../../components/shared/input/SearchInput';
import cx from 'classnames';
import * as styles from './Courses.module.css'

const Courses = () => {
    const { t } = useTranslation();
    const courses = useClassSelector();
    const { emitter } = useContext(ModalContext)
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data);

    const handleRate = (data) => emitter.emit(ModalEvents.RATE_MODAL, data);

    return (
        <div className="box col-span-5 grid grid-rows-6 gap-4">
            <div className="box-wrapper row-span-1">
                <SearchInput options={searchOptions} />

            </div>
            <div className="row-span-5">
                <ul className={styles.uList}>
                    {courses.map((element, index) => (
                        <li className={styles.elementList}>
                            <div className="w-full text-grey-darkest">{`${index + 1}) ${element.name}`}</div>
                            <Tooltip title={t('shared.detail')} placement='top' arrow>
                                <button className={cx(styles.button, styles.greenButton)}
                                    onClick={() => handleEdit(element)}><BiDetail /></button>
                            </Tooltip>
                            <Tooltip title={t('shared.rate')} placement='top' arrow>
                                <button className={cx(styles.button, styles.greenButton)}
                                    onClick={() => handleRate(element)}><SiOpslevel /></button>
                            </Tooltip>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default memo(Courses)
