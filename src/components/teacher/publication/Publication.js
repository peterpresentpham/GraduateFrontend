import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import { useUserSelector } from "../../../contexts/UserContext"
import cx from 'classnames'
import * as styles from './Publication.module.css'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"
import SearchInput from "../../shared/input/SearchInput"
import { OK_PUBLICATION } from "../../../constants/Common"

const Publication = () => {
    const { t } = useTranslation();
    const publications = useUserSelector('publication');
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    const handleEdit = (data) => emitter.emit(ModalEvents.PUBLICATION_MODAL, data)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL);

    const handleAccuracy = () => {

    }

    const handleReturnAccuracy = () => {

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
                                <button className={cx(styles.button, styles.greenButton)}
                                    onClick={() => handleEdit(element)}>{t('shared.detail')}</button>
                                {element.status == OK_PUBLICATION ? null : <>
                                    <button className={cx(styles.button, styles.redButton)}
                                        onClick={() => handleAccuracy()}>{t('shared.accuracy')}</button>
                                    <button className={cx(styles.button, styles.yellowButton)}
                                        onClick={() => handleReturnAccuracy()}>{t('shared.returnAccuracy')}</button>
                                </>}
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default memo(Publication);
