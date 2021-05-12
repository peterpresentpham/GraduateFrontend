import { Tooltip } from '@material-ui/core';
import React, { memo, useContext, useEffect } from 'react'
import { BiDetail } from 'react-icons/bi';
import { SiOpslevel } from 'react-icons/si';
import ModalEvents from '../../constants/ModalEvents';
import { useClassDispatch, useClassSelector } from '../../contexts/ClassContext';
import ModalContext from '../../contexts/ModalContext';
import SearchInput from '../../components/shared/input/SearchInput';
import cx from 'classnames';
import * as styles from './student.module.css';
import { GetItem } from '../../Storages/ClientStorage';
import { JWT } from '../../constants/Common';
import { GetClassForStudent } from '../../api/classApi';
import { ClassEvent } from '../../constants/ContextEvent';
import { navigate } from "gatsby-link"
import StudentLayout from '../../components/shared/layout/StudentLayout';
import { formatMessage } from 'devextreme/localization';

const Courses = () => {
    const courses = useClassSelector();
    const { emitter } = useContext(ModalContext)
    const classDispatch = useClassDispatch();
    const searchOptions = [
        formatMessage('all'), formatMessage('mainAuthor'), formatMessage('authors')
    ]

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const class_list = await GetClassForStudent(jwt);
                if (class_list.status) {
                    classDispatch({
                        'type': ClassEvent.INIT_CLASS,
                        'payload': class_list.data
                    })
                }
            }
            else navigate('/login')
        })();
    }, []);

    const handleEdit = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data);

    const handleRate = (data) => emitter.emit(ModalEvents.RATE_MODAL, data);

    return (
        <StudentLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{display: 'block'}}>
                <div className="box-wrapper row-span-1">
                    <SearchInput options={searchOptions} />
                </div>
                <div className="row-span-5">
                    <ul className={styles.uList}>
                        {courses?.map((element, index) => (
                            <li className={styles.elementList}>
                                <div className="w-full text-grey-darkest">{`${index + 1}) ${element.name}`}</div>
                                <Tooltip title={formatMessage('detail')} placement='top' arrow>
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handleEdit(element)}><BiDetail /></button>
                                </Tooltip>
                                <Tooltip title={formatMessage('rate')} placement='top' arrow>
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handleRate(element)}><SiOpslevel /></button>
                                </Tooltip>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </StudentLayout>
    )
}

export default memo(Courses);
