import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import { useUserSelector } from "../../contexts/UserContext";
import DetailElement from "../students/Detail/DetailElement";
import cx from 'classnames';
import { CoursesSvg, ProjectSvg, PublicationSvg, ResearchSvg, SummarySvg } from "../Svg";
import * as styles from './Detail.module.css';

const Detail = () => {
    const { t } = useTranslation();
    const user = useUserSelector();

    return (
        <div class="bg-gray-100 col-span-5">
            <div class="container mx-auto my-5 p-5">
                <div class="md:flex no-wrap md:-mx-2 ">
                    <div class="w-full md:w-3/12 md:mx-2">
                        <div class="bg-white p-3 border-t-4 border-green-400">
                            <div class="image overflow-hidden">
                                <img class="h-auto w-full mx-auto" src={user.avatar_url} alt="" />
                            </div>
                            <h1 class="text-gray-900 font-bold text-xl leading-8 my-1">{user.name}</h1>
                            <h3 class="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.degree}</h3>
                            <h3 class="text-gray-600 font-lg text-semibold leading-6">{user.teacher_information.position}</h3>
                        </div>
                        <div class="my-4"></div>
                    </div>

                    <div class="w-full md:w-9/12 mx-2 h-64">
                        <div class={styles.section}>
                            <div class={styles.heading}>
                                <span clas="text-green-500">
                                    <SummarySvg />
                                </span>
                                <span class="tracking-wide">{t('user.teacher.summary')}</span>
                            </div>
                            <div class={"text-gray-700 text-justify"}>{user.teacher_information.introduction}</div>
                        </div>
                    </div>
                </div>

                <div class={styles.mainSection}>
                    <div class={styles.heading}>
                        <span clas="text-green-500">
                            <PublicationSvg />
                        </span>
                        <span class="tracking-wide">{t('user.teacher.publication.text')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.publication.map((element, index) => (
                                <li class={styles.elementList}>
                                    {element.title}
                                    <div class={cx('h-0 invisible', styles.element)}>
                                        <div class={styles.elementContainer}>
                                            <DetailElement title={t('shared.title')} text={element.title} />
                                            <DetailElement title={t('user.teacher.publication.mainAuthor')} text={element.mainAuthor} />
                                            <DetailElement title={t('user.teacher.publication.authors')} text={element.authors} />
                                            <DetailElement title={t('user.teacher.publication.conference')} text={element.conference} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div class={styles.mainSection}>
                    <div class={styles.heading}>
                        <span clas="text-green-500">
                            <ResearchSvg />
                        </span>
                        <span class="tracking-wide">{t('user.teacher.research')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.research.map((element, index) => (
                                <li class={styles.elementList}>
                                    {element.title}
                                    <div class={cx('h-0 invisible', styles.element)}>
                                        <div class={styles.elementContainer}>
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
                                <li class={styles.elementList}>
                                    {element.title}
                                    <div class={cx('h-0 invisible', styles.element)}>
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
                            {user.courses.map((element, index) => (
                                <li class={styles.elementList}>
                                    {element.title}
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
