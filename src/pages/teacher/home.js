import React, { memo, useEffect } from "react"
import * as styles from './teacher.module.css';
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
import CustomAccordion from '../../components/customnavigate/CustomAccordion';
import { formatMessage } from "devextreme/localization";

const Home = () => {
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

            const class_list = await GetBasicClassForTeacher('current', jwt);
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

    const DisplayPublication = (element) => {
        debugger
        console.log(element);
        let authors = ''
        let authorsCount = element.authors.length;
        for (var i = 0; i < authorsCount - 1; i++) authors += `${element.authors[i].name}, `;
        authors += element.authors[authorsCount - 1].name;

        return (
            <li className={styles.elementList}>
                <div className={styles.element}>
                    <DetailElement title={formatMessage('title')} text={element.title} />
                    <DetailElement title={formatMessage('authors')} text={authors} />
                    <DetailElement title={formatMessage('conference')} text={element.conference} />
                    <DetailElement title={formatMessage('issuedDate')} text={element.issuedDate} />
                    <div class="grid grid-cols-12">
                        <div class="px-4 py-2 font-semibold col-span-2">Link</div>
                        <a href={element.url} target="_blank" class="px-4 py-2 col-span-10">{element.url}</a>
                    </div>
                    <DetailElement title={formatMessage('numberOfPage')} text={element.numberOfPage} />
                    <DetailElement title={formatMessage('typePublish')} text={element.typePublish.title} />
                    <DetailElement title={formatMessage('benefit')} text={element.benefit} />
                </div>
            </li>
        )
    }

    const DisplayCourses = (element) => {
        return (
            <li class={styles.elementList}>
                <div class={styles.element}>
                    <DetailElement title={formatMessage('nameCourse')} text={element.name} />
                    <DetailElement title={formatMessage('courseId')} text={element.courseId} />
                    <DetailElement title={formatMessage('classId')} text={element.classId} />
                    <DetailElement title={formatMessage('program')} text={element.program} />
                </div>
            </li>
        )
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
                                    <span className={styles.textHeader}>{formatMessage('summary')}</span>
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
                            <span className={styles.textHeader}>{formatMessage('publication')}</span>
                        </div>
                        <div className={styles.mainSection}>
                            <ul>
                                {publications &&
                                    <CustomAccordion
                                        dataSource={publications}
                                        CustomItem={DisplayPublication}
                                    />}
                            </ul>
                        </div>
                    </div>

                    <div class="my-4"></div>
                    <div class={styles.mainSection}>
                        <div class={styles.heading}>
                            <span clas="text-green-500">
                                <CoursesSvg color="rgba(239, 68, 68, var(--tw-text-opacity))" />
                            </span>
                            <span class={styles.textHeader}>{formatMessage('course')}</span>
                        </div>
                        <div class={styles.mainSection}>
                            <ul>
                                {classList &&
                                    <CustomAccordion
                                        dataSource={classList}
                                        CustomItem={DisplayCourses}
                                        CustomTitle={(data) => {
                                            return `${data.name}`
                                        }}
                                    />}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Home);
