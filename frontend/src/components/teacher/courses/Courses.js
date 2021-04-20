import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import { useUserSelector } from "../../../contexts/UserContext"
import cx from 'classnames'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"
import SearchInput from "../../shared/input/SearchInput"
import * as styles from './Courses.module.css';

const Courses = () => {
    const { t } = useTranslation();
    const courses = useUserSelector('courses');
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data)

    const handleAccuracy = () => {

    }

    return (
        <div className="box col-span-5 grid grid-rows-6 gap-4">
            <SearchInput options={searchOptions} />
            <div className="row-span-5">
                <ul className={styles.uList}>
                    {courses.map((element, index) => (
                        <li className={styles.elementList}>
                            <div className="w-full text-grey-darkest">{`${index + 1}) ${element.title}`}</div>
                            <button className={cx(styles.button, styles.greenButton)}
                                onClick={() => handleEdit(element)}>{t('shared.detail')}</button>
                            {element.accuracy ? null : <button className={cx(styles.button, styles.redButton)}
                                onClick={() => handleAccuracy()}>{t('shared.accuracy')}</button>}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default memo(Courses);
