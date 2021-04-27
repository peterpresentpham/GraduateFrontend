import React, { memo, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { EducationSvg, UserSvg, CoursesSvg } from "../../components/Svg"
import DetailElement from "../../components/shared/DetailElement"
import * as styles from './Detail.module.css'
import { useUserDispatch, useUserSelector } from "../../contexts/UserContext"
import Layout from "../../components/shared/layout/Layout"
import Sidebar from "../../components/sidebar/student/Sidebar"
import { GetItem } from "../../Storages/ClientStorage"
import { JWT } from "../../constants/Common"
import { GetUserProfile } from "../../api/user"
import { UserEvent } from "../../constants/ContextEvent"
import { navigate } from "gatsby-link"

const Detail = () => {
    const { t } = useTranslation();
    const user = useUserSelector();
    const userDispatch = useUserDispatch();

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
            }
            else navigate('/login')
        })();
    }, []);

    return (
        <Layout>
            <Sidebar />
            {user && user.name ?
                <div className="bg-gray-100 col-span-5">
                    <div className="container mx-auto my-5 p-5">
                        <div className="md:flex no-wrap md:-mx-2 ">
                            <div className="w-full md:w-3/12 md:mx-2">
                                <div className="bg-white p-3 border-t-4 border-red-400">
                                    <div className="image overflow-hidden">
                                        <img className="h-auto w-full mx-auto" src={user.avatar_url} alt="" />
                                    </div>
                                    <h1 className="text-gray-900 font-bold text-xl leading-8 my-1">{user.name}</h1>
                                    <h3 className="text-gray-600 font-lg text-semibold leading-6">{user.student_information.class}</h3>
                                    <ul
                                        className="bg-gray-100 text-gray-600 hover:text-gray-700 hover:shadow py-2 px-3 mt-3 divide-y rounded shadow-sm">
                                        <li className="flex items-center py-3">
                                            <span>{t('user.student.status')}</span>
                                            <span className="ml-auto">
                                                <span className="bg-red-500 py-1 px-2 rounded text-white text-sm">
                                                    {t(`user.student.${user.student_information.status}`)}
                                                </span>
                                            </span>
                                        </li>
                                        <li className="flex items-center py-3">
                                            <span>{t('user.student.yearInUniversity')}</span>
                                            <span className="ml-auto">{user.student_information.yearInUniversity}</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="my-4"></div>
                            </div>

                            <div className="w-full md:w-9/12 mx-2 h-64">
                                <div className={styles.section}>
                                    <div className={styles.heading}>
                                        <span clas="text-green-500">
                                            <CoursesSvg />
                                        </span>
                                        <span className="tracking-wide">{t('user.student.about')}</span>
                                    </div>
                                    <div className={styles.mainSection}>
                                        <div className={styles.mainSectionContainer}>
                                            <DetailElement div={5} title={t('user.name')} text={user.name} />
                                            <DetailElement div={5} title={t('user.gender')} text={t(`user.${user.gender}`)} />
                                            <DetailElement div={5} title={t('user.student.yearInUniversity')} text={user.student_information.yearInUniversity} />
                                            <DetailElement div={5} title={t('user.student.class')} text={user.student_information.clas} />
                                            <DetailElement div={5} title={t('user.student.level')} text={user.student_information.level} />
                                            <DetailElement div={5} title={t('user.student.course')} text={user.student_information.course} />
                                            <DetailElement div={5} title={t('user.student.program')} text={user.student_information.program} />
                                            <div className="grid grid-cols-12">
                                                <div className="px-4 py-2 col-span-5 font-semibold">Email</div>
                                                <div className="px-4 py-2">
                                                    <a className="text-red-800" href={`mailto:${user.email}`}>{user.email}</a>
                                                </div>
                                            </div>
                                            <DetailElement div={5} title={t('user.student.school')} text={user.student_information.school} />
                                            <DetailElement div={5} title={t('user.student.status')} text={t(`user.student.${user.student_information.status}`)} />
                                        </div>
                                    </div>
                                </div>
                                <div className="my-4"></div>
                                <div className={styles.section}>
                                    <div className={styles.heading}>
                                        <span clas="text-green-500">
                                            <EducationSvg />
                                        </span>
                                        <span className="tracking-wide">{t('user.student.education')}</span>
                                    </div>
                                    <div className={styles.mainSection}>
                                        <div className={styles.mainSectionContainer}>
                                            <DetailElement div={5} title={t('user.semester')} text={user.education_information.semester} />
                                            <DetailElement div={5} title={t('user.student.accumulation')} text={user.education_information.accumulation} />
                                            <DetailElement div={5} title={t('user.student.cpa')} text={user.education_information.cpa} />
                                            <DetailElement div={5} title={t('user.student.educationLevel')} text={user.education_information.level} />
                                            <DetailElement div={5} title={t('user.student.debt')} text={user.education_information.debt} />
                                            <DetailElement div={5} title={t('user.student.warningLevel')} text={user.education_information.warningLevel} />
                                        </div>
                                    </div>
                                </div>
                                <div className="my-4"></div>
                                <div className={styles.section}>
                                    <div className={styles.heading}>
                                        <span className="text-green-500">
                                            <UserSvg />
                                        </span>
                                        <span className="tracking-wide">{t('user.persional')}</span>
                                    </div>
                                    <div className={styles.mainSection}>
                                        <div className={styles.mainSectionContainer}>
                                            <DetailElement div={5} title={t('user.address')} text={user.personal_information.address} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : null}
        </Layout>
    )
}

export default memo(Detail);
