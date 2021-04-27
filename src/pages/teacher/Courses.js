import React, { memo, useContext, useEffect } from "react"
import { useTranslation } from "react-i18next"
import cx from 'classnames'
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import SearchInput from "../../components/shared/input/SearchInput"
import * as styles from './Courses.module.css';
import { useClassDispatch, useClassSelector } from "../../contexts/ClassContext"
import { Tooltip } from "@material-ui/core"
import { BiDetail } from "react-icons/bi"
import { AiOutlineAreaChart } from 'react-icons/ai'
import { GetItem } from "../../Storages/ClientStorage"
import { GetBasicClassForTeacher } from "../../api/classApi"
import { navigate } from 'gatsby-link';
import { ClassEvent } from "../../constants/ContextEvent"
import { JWT } from "../../constants/Common"
import Layout from "../../components/shared/layout/Layout"
import Sidebar from "../../components/sidebar/teacher/Sidebar"

const Courses = () => {
    const { t } = useTranslation();
    const courses = useClassSelector();
    const classDispatch = useClassDispatch();
    const { emitter } = useContext(ModalContext);
    const searchOptions = [
        t('shared.all'), t('user.teacher.publication.mainAuthor'), t('user.teacher.publication.authors')
    ]

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const class_list = await GetBasicClassForTeacher(jwt);
                if (class_list.status) {
                    classDispatch({
                        'type': ClassEvent.INIT_CLASS,
                        'payload': class_list.data
                    })
                }
            }
            else navigate('/login');
        })();
    }, []);

    const handleDetail = (data) => emitter.emit(ModalEvents.COURSES_MODAL, data)

    const handleChartDisplay = (data) => emitter.emit(ModalEvents.COURSES_CHART_MODAL, data)

    return (
        <Layout>
            <Sidebar />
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
        </Layout>
    )
}

export default memo(Courses);
