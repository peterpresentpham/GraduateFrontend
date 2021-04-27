import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import cx from 'classnames'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"
import SearchInput from "../../../components/shared/input/SearchInput"
import * as styles from './Courses.module.css';
import { useClassSelector } from "../../../contexts/ClassContext"
import { Tooltip } from "@material-ui/core"
import { BiDetail } from "react-icons/bi"
import { AiOutlineAreaChart } from 'react-icons/ai'

const Courses = () => {
    const { t } = useTranslation();
    const courses = useClassSelector();
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleDetail = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data)

    const handleChartDisplay = (data) => emitter.emit(ModalEvents.COURSES_CHART_MODAL, data)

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
                                    onClick={() => handleDetail(element)}><BiDetail /></button>
                            </Tooltip>
                            <Tooltip title={t('shared.evaluate')} placement='top' arrow>
                                <button className={cx(styles.button, styles.greenButton)}
                                    onClick={() => handleChartDisplay(element)}><AiOutlineAreaChart /></button>
                            </Tooltip>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default memo(Courses);
