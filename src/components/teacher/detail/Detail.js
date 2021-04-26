import cx from 'classnames';
import { isArray } from 'lodash';
import React, { memo } from "react"
import * as styles from './Detail.module.css';
import { useTranslation } from "react-i18next";
import DetailElement from "../../shared/DetailElement";
import { ClassEvent, PublicationEvent, UserEvent } from "../../../constants/ContextEvent";
import { useUserDispatch, useUserSelector } from "../../../contexts/UserContext";
import { useClassDispatch, useClassSelector } from "../../../contexts/ClassContext";
import { CoursesSvg, ProjectSvg, PublicationSvg, ResearchSvg, SummarySvg } from "../../Svg";
import { usePublicationDispatch, usePublicationSelector } from "../../../contexts/PublicationContext";

const Detail = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const classList = useClassSelector();
    const publications = usePublicationSelector();
    const userDispatch = useUserDispatch();
    const classDispatch = useClassDispatch();
    const publicationDispatch = usePublicationDispatch();

    const handleDisplayDetail = (path, index, detail) => {
        userDispatch({
            'type': UserEvent.SET_DETAIL,
            'payload': {
                'path': path,
                'index': index,
                'detail': !detail
            }
        })
    }

    const handleDisplayCourseDetail = (index, detail) => {
        classDispatch({
            'type': ClassEvent.SET_DETAIL,
            'payload': {
                'index': index,
                'detail': !detail
            }
        })
    }

    const handleDisplayPublicationDetail = (index, detail) => {
        publicationDispatch({
            'type': PublicationEvent.SET_DETAIL,
            'payload': {
                'index': index,
                'detail': !detail
            }
        })
    }

    return (
        <div className="bg-gray-100 col-span-5">
            <div className="container mx-auto my-5 p-5">
                <div className="md:flex no-wrap md:-mx-2 ">
                    <div className="w-full md:w-3/12 md:mx-2">
                        <div className="bg-white p-3 border-t-4 border-green-400">
                            <div className="image overflow-hidden">
                                <img className="h-auto w-full mx-auto" src={user.avatar_url} alt="" />
                            </div>
                            <h1 className="text-gray-900 font-bold text-xl leading-8 my-1">{user.name}</h1>
                            <h3 className="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.degree}</h3>
                            <h3 className="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.position}</h3>
                        </div>
                        <div className="my-4"></div>
                    </div>

                    <div className="w-full md:w-9/12 mx-2 h-64">
                        <div className={styles.section}>
                            <div className={styles.heading}>
                                <span clas="text-green-500">
                                    <SummarySvg />
                                </span>
                                <span className="tracking-wide">{t('user.teacher.summary')}</span>
                            </div>
                            <div className={"text-gray-700 text-justify"}>{user.teacher_information.introduction}</div>
                        </div>
                    </div>
                </div>

                <div className={styles.mainSection}>
                    <div className={styles.heading}>
                        <span clas="text-green-500">
                            <PublicationSvg />
                        </span>
                        <span className="tracking-wide">{t('user.teacher.publication.text')}</span>
                    </div>
                    <div className={styles.mainSection}>
                        <ul className={styles.uList}>
                            {publications?.map((element, index) => {
                                return (
                                    <li className={styles.elementList} onClick={() => handleDisplayPublicationDetail(index, element.detail)}>
                                        {element.title}
                                        <div className={element.detail ? styles.element : cx('h-0 invisible', styles.element)}>
                                            <div className={element.detail ? styles.element : cx('h-0 invisible', styles.element)}>
                                                <DetailElement title={t('shared.title')} text={element.title} />
                                                <DetailElement title={t('user.teacher.publication.mainAuthor')} text={element.mainAuthor} />
                                                <DetailElement title={t('user.teacher.publication.authors')} text={element.authors} />
                                                <DetailElement title={t('user.teacher.publication.conference')} text={element.conference} />
                                                <DetailElement title={t('shared.date')} text={element.issuedDate} />
                                                <div class="grid grid-cols-12">
                                                    <div class="px-4 py-2 font-semibold col-span-2">{t('shared.url')}</div>
                                                    <a href={element.url} target="_blank" class="px-4 py-2 col-span-10">{element.url}</a>
                                                </div>
                                                <DetailElement title={t('shared.numberOfPage')} text={element.numberOfPage} />
                                                <DetailElement title={t('shared.typePublish')} text={element.typePublish} />
                                                <DetailElement title={t('shared.benefit')} text={element.benefit} />
                                            </div>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>

                {/* <div className={styles.mainSection}>
                    <div className={styles.heading}>
                        <span clas="text-green-500">
                            <ResearchSvg />
                        </span>
                        <span className="tracking-wide">{t('user.teacher.research')}</span>
                    </div>
                    <div className={styles.mainSection}>
                        <ul className={styles.uList}>
                            {user.research.map((element, index) => (
                                <li className={styles.elementList} onClick={() => handleDisplayDetail('research', index, element.detail)}>
                                    {element.title}
                                    <div className={element.detail ? styles.element : cx('h-0 invisible', styles.element)}>
                                        <div className={styles.elementContainer}>
                                            <DetailElement title={t('shared.title')} text={element.title} />
                                            <DetailElement title={t('shared.summary')} text={element.summary} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div class="my-4"></div>
                <div class={styles.mainSection}>
                    <div class={styles.heading}>
                        <span clas="text-green-500">
                            <ProjectSvg />
                        </span>
                        <span class="tracking-wide">{t('user.teacher.project.text')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.project.map((element, index) => (
                                <li class={styles.elementList} onClick={() => handleDisplayDetail('project', index, element.detail)}>
                                    {element.title}
                                    <div className={element.detail ? styles.element : cx('h-0 invisible', styles.element)}>
                                        <div class={styles.elementContainer}>
                                            <DetailElement title={t('shared.title')} text={element.title} />
                                            <DetailElement title={t('user.teacher.project.mainAuthor')} text={element.mainAuthor} />
                                            <DetailElement title={t('user.teacher.project.authors')} text={element.authors} />
                                            <DetailElement title={t('user.teacher.project.idNumber')} text={element.idNumber} />
                                            <DetailElement title={t('shared.date')} text={element.issuedDate} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                 */}

                <div class="my-4"></div>
                <div class={styles.mainSection}>
                    <div class={styles.heading}>
                        <span clas="text-green-500">
                            <CoursesSvg />
                        </span>
                        <span class="tracking-wide">{t('user.teacher.course.text')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {isArray(classList) && classList.map((element, index) => (
                                <li class={styles.elementList} onClick={() => handleDisplayCourseDetail(index, element.detail)}>
                                    {element.name}
                                    <div class={cx('h-0 invisible', styles.element)}>
                                        <div class={styles.elementContainer}>
                                            <DetailElement title={t('shared.name')} text={element.name} />
                                            <DetailElement title={t('user.teacher.course.courseId')} text={element.courseId} />
                                            <DetailElement title={t('user.teacher.course.classId')} text={element.classId} />
                                            <DetailElement title={t('user.teacher.course.program')} text={element.program} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(Detail);
