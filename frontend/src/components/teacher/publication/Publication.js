import React, { memo, useContext } from "react"
import { useTranslation } from "react-i18next"
import { useUserSelector } from "../../../contexts/UserContext"
import { SearchSvg } from "../../Svg"
import cx from 'classnames'
import Button from '../../shared/button/Button'
import * as styles from './Publication.module.css'
import ModalEvents from "../../../constants/ModalEvents"
import ModalContext from "../../../contexts/ModalContext"

const Publication = () => {
    const { t } = useTranslation();
    const publications = useUserSelector('publication');
    const { emitter } = useContext(ModalContext)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL)

    return (
        <div className="box col-span-5 grid grid-rows-6 gap-4">
            <div className="box-wrapper row-span-1">
                <div className=" bg-white rounded flex items-center w-full p-3 shadow-sm border border-gray-200">
                    <button className="outline-none focus:outline-none">
                        <SearchSvg />
                    </button>
                    <input type="search" placeholder={t('user.teacher.publication.searchText')} className="w-full pl-4 text-sm outline-none focus:outline-none bg-transparent" />
                    <div className="select">
                        <select x-model="image_type" className="text-sm outline-none focus:outline-none bg-transparent">
                            <option value="all" selected>{t('shared.all')}</option>
                            <option value="main">{t('user.teacher.publication.mainAuthor')}</option>
                            <option value="author">{t('user.teacher.publication.authors')}</option>
                        </select>
                    </div>
                </div >
            </div>
            <div className="row-span-5">
                <ul className={styles.uList}>
                    {publications.map((element, index) => (
                        <li className={styles.elementList}>
                            <div className="w-full text-grey-darkest">{`${index + 1}) ${element.title}`}</div>
                            <Button className={cx(styles.button, styles.greenButton)}
                                onClick={() => handleAdd()}>{t('shared.detail')}</Button>
                            <Button className={cx(styles.button, styles.redButton)}
                                onClick={() => handleAdd()}>{t('shared.accuracy')}</Button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default memo(Publication);
