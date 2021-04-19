import React, { memo } from "react"
import { useTranslation } from "react-i18next"
import { EducationSvg, UserSvg, CoursesSvg } from "../../Svg"
import DetailElement from "../../shared/DetailElement"
import * as styles from './Detail.module.css'
import { useUserSelector } from "../../../contexts/UserContext"

const Detail = () => {
    const { t } = useTranslation();
    const user = useUserSelector();

    return (
        <>
            {user && user.name ?
                <div class="bg-gray-100 col-span-5">
                    <div class="container mx-auto my-5 p-5">
                        <div class="md:flex no-wrap md:-mx-2 ">
                            <div class="w-full md:w-3/12 md:mx-2">
                                <div class="bg-white p-3 border-t-4 border-green-400">
                                    <div class="image overflow-hidden">
                                        <img class="h-auto w-full mx-auto" src={user.avatar_url} alt="" />
                                    </div>
                                    <h1 class="text-gray-900 font-bold text-xl leading-8 my-1">{user.name}</h1>
                                    <h3 class="text-gray-600 font-lg text-semibold leading-6">{user.student_information.class}</h3>
                                    <ul
                                        class="bg-gray-100 text-gray-600 hover:text-gray-700 hover:shadow py-2 px-3 mt-3 divide-y rounded shadow-sm">
                                        <li class="flex items-center py-3">
                                            <span>{t('user.student.status')}</span>
                                            <span class="ml-auto"><span
                                                class="bg-green-500 py-1 px-2 rounded text-white text-sm">{t(`user.student.${user.student_information.status}`)}</span></span>
                                        </li>
                                        <li class="flex items-center py-3">
                                            <span>{t('user.student.yearInUniversity')}</span>
                                            <span class="ml-auto">{user.student_information.yearInUniversity}</span>
                                        </li>
                                    </ul>
                                </div>
                                <div class="my-4"></div>
                            </div>

                            <div class="w-full md:w-9/12 mx-2 h-64">
                                <div class={styles.section}>
                                    <div class={styles.heading}>
                                        <span clas="text-green-500">
                                            <CoursesSvg />
                                        </span>
                                        <span class="tracking-wide">{t('user.student.about')}</span>
                                    </div>
                                    <div class={styles.mainSection}>
                                        <div class={styles.mainSectionContainer}>
                                            <DetailElement title={t('user.name')} text={user.name} />
                                            <DetailElement title={t('user.gender')} text={t(`user.${user.gender}`)} />
                                            <DetailElement title={t('user.student.yearInUniversity')} text={user.student_information.yearInUniversity} />
                                            <DetailElement title={t('user.student.class')} text={user.student_information.clas} />
                                            <DetailElement title={t('user.student.level')} text={user.student_information.level} />
                                            <DetailElement title={t('user.student.course')} text={user.student_information.course} />
                                            <DetailElement title={t('user.student.program')} text={user.student_information.program} />
                                            <div class="grid grid-cols-2">
                                                <div class="px-4 py-2 font-semibold">Email</div>
                                                <div class="px-4 py-2">
                                                    <a class="text-blue-800" href={`mailto:${user.email}`}>{user.email}</a>
                                                </div>
                                            </div>
                                            <DetailElement title={t('user.student.school')} text={user.student_information.school} />
                                            <DetailElement title={t('user.student.status')} text={t(`user.student.${user.student_information.status}`)} />
                                        </div>
                                    </div>
                                </div>
                                <div class="my-4"></div>
                                <div class={styles.section}>
                                    <div class={styles.heading}>
                                        <span clas="text-green-500">
                                            <EducationSvg />
                                        </span>
                                        <span class="tracking-wide">{t('user.student.education')}</span>
                                    </div>
                                    <div class={styles.mainSection}>
                                        <div class={styles.mainSectionContainer}>
                                            <DetailElement title={t('user.semester')} text={user.education_information.semester} />
                                            <DetailElement title={t('user.student.accumulation')} text={user.education_information.accumulation} />
                                            <DetailElement title={t('user.student.cpa')} text={user.education_information.cpa} />
                                            <DetailElement title={t('user.student.educationLevel')} text={user.education_information.level} />
                                            <DetailElement title={t('user.student.debt')} text={user.education_information.debt} />
                                            <DetailElement title={t('user.student.warningLevel')} text={user.education_information.warningLevel} />
                                        </div>
                                    </div>
                                </div>
                                <div class="my-4"></div>
                                <div class={styles.section}>
                                    <div class={styles.heading}>
                                        <span clas="text-green-500">
                                            <UserSvg />
                                        </span>
                                        <span class="tracking-wide">{t('user.persional')}</span>
                                    </div>
                                    <div class={styles.mainSection}>
                                        <div class={styles.mainSectionContainer}>
                                            <DetailElement title={t('user.address')} text={user.personal_information.address} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : null}
        </>
    )
}

export default memo(Detail);
