import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import { useUserSelector } from "../../contexts/UserContext";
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
                            <h3 class="text-gray-600 font-lg text-semibold leading-6">Công nghệ thông tin 09 -K62</h3>
                            <ul
                                class="bg-gray-100 text-gray-600 hover:text-gray-700 hover:shadow py-2 px-3 mt-3 divide-y rounded shadow-sm">
                                <li class="flex items-center py-3">
                                    <span>{t('user.student.status')}</span>
                                    <span class="ml-auto"><span
                                        class="bg-green-500 py-1 px-2 rounded text-white text-sm">{t('user.student.studing')}</span></span>
                                </li>
                                <li class="flex items-center py-3">
                                    <span>{t('user.student.yearInUniversity')}</span>
                                    <span class="ml-auto">2017</span>
                                </li>
                            </ul>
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
                        <span class="tracking-wide">{t('user.teacher.publication')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.publication.map((element, index) => (
                                <li class={styles.elementList}>{element.title}</li>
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
                                <li class={styles.elementList}>{element.title}</li>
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
                        <span class="tracking-wide">{t('user.teacher.project')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.project.map((element, index) => (
                                <li class={styles.elementList}>{element.title}</li>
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
                        <span class="tracking-wide">{t('user.teacher.course')}</span>
                    </div>
                    <div class={styles.mainSection}>
                        <ul class={styles.uList}>
                            {user.courses.map((element, index) => (
                                <li class={styles.elementList}>{element.title}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(Detail);
