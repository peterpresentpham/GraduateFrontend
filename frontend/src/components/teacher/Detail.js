import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import { CoursesSvg, ProjectSvg, PublicationSvg, ResearchSvg, SummarySvg } from "../Svg";
import * as styles from './Detail.module.css';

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
                                    <SummarySvg />
                                </span>
                                <span class="tracking-wide">{t('user.teacher.summary')}</span>
                            </div>
                            <div class={"text-gray-700 text-justify"}>
                                Tiến sĩ Nguyễn Bình Minh nhận bằng Kĩ sư chuyên ngành Máy tính hỗ trợ thiết kế của Viện Công nghệ Tự động hóa và Thông tin, Trường Đại học Tổng hợp kĩ thuật Tambov (Liên bang Nga) năm 2008 và bằng Tiến sĩ về Tin học ứng dụng tại Khoa Tin học và Công nghệ Thông tin, Trường Đại học Kĩ thuật Slovak tại Bratislava (Slovakia) năm 2013. Từ năm 2008 đến năm 2013, anh làm việc tại Viện Tin học thuộc Viện Hàn lâm Khoa học Slovak (Slovakia) với vai trò nghiên cứu viên. Hiện nay, anh là giảng viên, đồng thời là Trưởng bộ môn Hệ thống thông tin, Viện Công nghệ thông tin và truyền thông, trường Đại học Bách khoa Hà Nội. Anh đã và đang tham gia các dự án nghiên cứu và phát triển trong và ngoài nước như dự án tài trợ bởi Ủy ban châu âu FP, các dự án quốc gia của Slovakia, dự án hợp tác quốc tế giữa Việt Nam và các nước khác, Nafosted, KC01, dự án cấp Bộ Giáo dục đào tạo, và dự án trường Đại học Bách khoa Hà Nội. Anh cũng là tác giả và đồng tác giả của các bài báo khoa học chuyên ngành, và là phản biện của một số hội nghị và tạp chí trong nước và quốc tế. Anh quan tâm nghiên cứu về các hệ thống phân tán, và phân tích dữ liệu.
                            </div>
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
                        <div>aaaaaaaaa</div>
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
                        <div>aaaaaaaaa</div>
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
                        <div>aaaaaaaaa</div>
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
                        <div>aaaaaaaaa</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(Detail);
