import { DataGrid, SelectBox } from "devextreme-react"
import { Export } from "devextreme-react/chart"
import { Column, Grouping, HeaderFilter, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid"
import ArrayStore from "devextreme/data/array_store"
import { formatMessage } from "devextreme/localization"
import { navigate } from "gatsby-link"
import React, { memo, useEffect, useState } from "react"
import { GetEvaluateByAdminWithSemester, GetEvaluateByAdminWithCurrentSemester } from "../../../api/evaluate"
import { GetAllSemesters } from "../../../api/semester"
import { ToastError } from "../../../components/shared/CustomToast"
import Layout from "../../../components/shared/layout/Layout"
import TeacherLeftSidebar from "../../../components/sidebar/admin/TeacherLeftSidebar"
import TopSidebar from "../../../components/sidebar/admin/TopSidebar"
import { JWT } from "../../../constants/Common"
import { GetItem } from "../../../Storages/ClientStorage";
import { exportExcel, Round } from "../../../utils"

const select = ['conscientious', 'research', 'compliance', 'cooperate', 'serve', 'course', 'course_apartment',
    'course_student', 'research_raw', 'semester_id', 'semester_title', 'teacher_name', 'teacher_id']

const Evaluate = () => {
    const [evaluate, setEvaluate] = useState(null);
    const [semesters, setSemesters] = useState([]);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                let semester_list = await GetAllSemesters(jwt);
                if (semester_list.status) setSemesters(semester_list.data);
                const res = await GetEvaluateByAdminWithCurrentSemester(jwt);
                if (res.status) {
                    const data = res.data;
                    const tempArray = data.map((element, index) => {
                        if (element['course_student'] == 0) element['course'] = Round(element['course_apartment'] / 2, 2);
                        else element['course'] = Round(0.3 * element['course_apartment'] + 1.4 * element['course_student'], 2);
                        element['research'] = 0;
                        element['research_raw'].forEach((element1, index1) => {
                            element['research'] += element1['knc'];
                        })
                        element['research'] = element['research'] * 10;
                        return element;
                    })
                    setEvaluate(tempArray);
                }
                else ToastError(formatMessage('fail'));
            }
            else navigate('/login');
        })();
    }, []);

    const onSemesterChanged = async (data) => {
        const res = await GetEvaluateByAdminWithSemester(data.value, GetItem(JWT, 'local'));
        if (res.status) {
            const data = res.data;
            const tempArray = data.map((element, index) => {
                if (element['course_student'] == 0) element['course'] = Round(element['course_apartment'] / 2, 2);
                else element['course'] = Round(0.3 * element['course_apartment'] + 1.4 * element['course_student'], 2);
                element['research'] = 0;
                element['research_raw'].forEach((element1, index1) => {
                    element['research'] += element1['knc'];
                })
                element['research'] = element['research'] * 10;
                return element;
            })
            setEvaluate(tempArray);
        }
        else ToastError(formatMessage('fail'));
    }

    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="box col-span-5 grid mr-5 mt-5 relative" style={{ display: 'block' }}>
                    {semesters.length > 0 &&
                        <div className="absolute z-50 flex items-center">
                            <div className="mr-5">{formatMessage('semester')}</div>
                            <SelectBox
                                dataSource={semesters}
                                onValueChanged={(e) => onSemesterChanged(e)}
                                displayExpr="title"
                                valueExpr="title"
                                defaultValue={semesters[0]['title']}
                            />
                        </div>}
                    <DataGrid
                        dataSource={{
                            store: new ArrayStore({ data: evaluate, key: 'teacher_id' }),
                            select: select
                        }}
                        onExporting={exportExcel}
                        showBorders={true}
                    >
                        <Sorting mode="multiple" />
                        <SearchPanel visible={true} />
                        <Grouping autoExpandAll={true} />
                        <Paging defaultPageSize={10} />
                        <HeaderFilter visible={true} allowSearch={true} />
                        <Column
                            dataField="teacher_name"
                            caption={formatMessage('teacher')}
                            groupIndex={0}
                        />
                        <Column
                            dataField="semester_title"
                            caption={formatMessage('semester')}
                            format="string"
                            alignment="center"
                            defaultSortOrder="des"
                        />
                        <Column caption={formatMessage('standard')} alignment="center">
                            <Column caption={formatMessage('workResult')} alignment="center">
                                <Column
                                    dataField="course"
                                    caption={formatMessage('courses')}
                                    dataType="number"
                                    alignment="center"
                                />
                                <Column
                                    dataField="research"
                                    caption={formatMessage('research')}
                                    dataType="number"
                                    alignment="center"
                                />
                                <Column
                                    dataField="serve"
                                    caption={formatMessage('serve')}
                                    format="decimal"
                                    alignment="center"
                                />
                            </Column>
                            <Column caption={formatMessage('attitude')} alignment="center">
                                <Column
                                    dataField="conscientious"
                                    caption={formatMessage('conscientious')}
                                    format="decimal"
                                    alignment="center"
                                />
                                <Column
                                    dataField="compliance"
                                    caption={formatMessage('compliance')}
                                    format="decimal"
                                    alignment="center"
                                />
                                <Column
                                    dataField="cooperate"
                                    caption={formatMessage('cooperate')}
                                    format="decimal"
                                    alignment="center"
                                />
                            </Column>
                        </Column>
                        <Export enabled={true} allowExportSelectedData={true} />
                    </DataGrid>
                </div>
            </div>
        </Layout>
    )
}

export default memo(Evaluate);
