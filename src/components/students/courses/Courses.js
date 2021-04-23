import React, { memo, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import ModalEvents from '../../../constants/ModalEvents';
import ModalContext from '../../../contexts/ModalContext';
import * as styles from './Courses.module.css'

const Courses = () => {
    const { t } = useTranslation();
    const { emitter } = useContext(ModalContext)

    const handleRate = (data) => emitter.emit(ModalEvents.RATE_MODAL, data);

    return (
        <button onClick={() => handleRate('123')}>11111111111</button>
    )
}

export default memo(Courses)
