import cx from 'classnames';
import React, { memo, useEffect } from "react"
import * as styles from './Detail.module.css';
import { useTranslation } from "react-i18next";
import DetailElement from "../../components/shared/DetailElement";
import { ClassEvent, PublicationEvent, UserEvent } from "../../constants/ContextEvent";
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext";
import { useClassDispatch, useClassSelector } from "../../contexts/ClassContext";
import { CoursesSvg, PublicationSvg, SummarySvg } from "../../components/Svg";
import { usePublicationDispatch, usePublicationSelector } from "../../contexts/PublicationContext";
import { GetItem } from '../../Storages/ClientStorage';
import { JWT } from '../../constants/Common';
import { GetUserProfile } from '../../api/user';
import { navigate } from 'gatsby-link';
import { GetBasicClassForTeacher } from '../../api/classApi';
import { GetPublicationByTeacher } from '../../api/publication';
import TeacherLayout from '../../components/shared/layout/TeacherLayout';

const Detail = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const userDispatch = useUserDispatch();
    const classList = useClassSelector();
    const publications = usePublicationSelector();
    const classDispatch = useClassDispatch();
    const publicationDispatch = usePublicationDispatch();

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const result = await GetUserProfile(jwt);
                if (result.status) {
                    userDispatch({
                        'type': UserEvent.INIT_USER,
                        'payload': result.data
                    })
                }
                else navigate('/login');
            }
            else navigate('/login')

            const class_list = await GetBasicClassForTeacher(jwt);
            if (class_list.status) {
                classDispatch({
                    'type': ClassEvent.INIT_CLASS,
                    'payload': class_list.data
                })
            }
            const publications = await GetPublicationByTeacher(jwt);
            if (publications.status) {
                publicationDispatch({
                    'type': PublicationEvent.INIT_PUBLICATION,
                    'payload': publications.data
                })
            }
        })();
    }, []);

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
        <TeacherLayout>
            <div className="bg-gray-100 col-span-5">
                <div className="container mx-auto my-5 p-5">
                    {user && <div className="md:flex no-wrap md:-mx-2 ">
                        <div className="w-full md:w-3/12 md:mx-2">
                            <div className="bg-white p-3 border-t-4 border-red-400">
                                <div className="image overflow-hidden">
                                    <img className="h-auto w-full mx-auto" src={user.avatar_url} alt="" />
                                </div>
                                <h1 className="text-gray-900 font-bold text-xl leading-8 my-1">{user.name}</h1>
                                {user.teacher_information &&
                                    <>
                                        <h3 className="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.degree}</h3>
                                        <h3 className="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.position}</h3>
                                    </>}
                            </div>
                            <div className="my-4"></div>
                        </div>

                        <div className="w-full md:w-9/12 mx-2 h-64">
                            <div className={styles.section}>
                                <div className={styles.heading}>
                                    <span clas="text-green-500">
                                        <SummarySvg color="rgba(239, 68, 68, var(--tw-text-opacity))" />
                                    </span>
                                    <span className={styles.textHeader}>{t('user.teacher.summary')}</span>
                                </div>
                                {user.teacher_information && <div className={"text-gray-700 text-justify"}>
                                    {user.teacher_information.introduction}
                                </div>}
                            </div>
                        </div>
                    </div>
                    }

                    <div className={styles.mainSection}>
                        <div className={styles.heading}>
                            <span clas="text-green-500">
                                <PublicationSvg color="rgba(239, 68, 68, var(--tw-text-opacity))" />
                            </span>
                            <span className={styles.textHeader}>{t('user.teacher.publication.text')}</span>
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

                    <div class="my-4"></div>
                    <div class={styles.mainSection}>
                        <div class={styles.heading}>
                            <span clas="text-green-500">
                                <CoursesSvg color="rgba(239, 68, 68, var(--tw-text-opacity))" />
                            </span>
                            <span class={styles.textHeader}>{t('user.teacher.course.text')}</span>
                        </div>
                        <div class={styles.mainSection}>
                            <ul class={styles.uList}>
                                {classList?.map((element, index) => (
                                    <li class={styles.elementList} onClick={() => handleDisplayCourseDetail(index, element.detail)}>
                                        {element.name}
                                        <div class={element.detail ? styles.element : cx('h-0 invisible', styles.element)}>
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
        </TeacherLayout>
    )
}

export default memo(Detail);
