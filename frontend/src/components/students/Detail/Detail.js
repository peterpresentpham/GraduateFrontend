import React, { memo } from "react"
import { useTranslation } from "react-i18next"
import { EducationSvg, UserSvg, CoursesSvg } from "../../Svg"
import DetailElement from "./DetailElement"
import * as styles from './Detail.module.css'

const Detail = () => {
    const { t } = useTranslation();

    return (
        <div class="bg-gray-100 col-span-5">
            <div class="container mx-auto my-5 p-5">
                <div class="md:flex no-wrap md:-mx-2 ">
                    <div class="w-full md:w-3/12 md:mx-2">
                        <div class="bg-white p-3 border-t-4 border-green-400">
                            <div class="image overflow-hidden">
                                <img class="h-auto w-full mx-auto"
                                    src="https://lavinephotography.com.au/wp-content/uploads/2017/01/PROFILE-Photography-112.jpg"
                                    alt="" />
                            </div>
                            <h1 class="text-gray-900 font-bold text-xl leading-8 my-1">Nguyễn Văn A</h1>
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
                                    <CoursesSvg />
                                </span>
                                <span class="tracking-wide">{t('user.student.about')}</span>
                            </div>
                            <div class={styles.mainSection}>
                                <div class={styles.mainSectionContainer}>
                                    <DetailElement title={t('user.name')} text={'Nguyễn Văn A'} />
                                    <DetailElement title={t('user.gender')} text={t('user.female')} />
                                    <DetailElement title={t('user.student.yearInUniversity')} text={2017} />
                                    <DetailElement title={t('user.student.class')} text={'Công nghệ thông tin 09-k62'} />
                                    <DetailElement title={t('user.student.level')} text={'Đào tạo đại trà'} />
                                    <DetailElement title={t('user.student.course')} text={'K62'} />
                                    <DetailElement title={t('user.student.program')} text={'Công nghệ thông tin-2017'} />
                                    <div class="grid grid-cols-2">
                                        <div class="px-4 py-2 font-semibold">Email</div>
                                        <div class="px-4 py-2">
                                            <a class="text-blue-800" href="mailto:jane@example.com">jane@example.com</a>
                                        </div>
                                    </div>
                                    <DetailElement title={t('user.student.school')} text={'Viện công nghệ thông tin và truyền thông'} />
                                    <DetailElement title={t('user.student.status')} text={t('user.student.studing')} />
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
                                    <DetailElement title={t('user.semester')} text={2017} />
                                    <DetailElement title={t('user.student.accumulation')} text={112} />
                                    <DetailElement title={t('user.student.cpa')} text={2.9} />
                                    <DetailElement title={t('user.student.educationLevel')} text={'Năm 4'} />
                                    <DetailElement title={t('user.student.debt')} text={0} />
                                    <DetailElement title={t('user.student.warningLevel')} text={0} />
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
                                    <DetailElement title={t('user.address')} text={"Hải Dương"} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(Detail);
