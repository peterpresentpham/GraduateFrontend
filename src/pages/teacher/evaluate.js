import DataGrid, { Column, ColumnChooser } from "devextreme-react/data-grid"
import { navigate } from "gatsby-link";
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetEvaluateTeacherBySemester } from "../../api/evaluate";
import { GetAllSemesters } from '../../api/semester';
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { COURSE, JWT, RESEARCH } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import { BiDetail } from 'react-icons/bi';
import { Tooltip } from "@material-ui/core";
import { SelectBox } from "devextreme-react";
import CourseEvaluate from "../../components/user/teacher/CourseEvaluate";
import PublicationEvaluate from "../../components/user/teacher/PublicationEvaluate";

const Evaluate = () => {
    const { t } = useTranslation();
    const [evaluate, setEvaluate] = useState(null);
    const [semesters, setSemesters] = useState([]);
    const [currentSemester, setCurrent] = useState(null);
    const [detail, setDetail] = useState(null);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                let semester_list = await GetAllSemesters(jwt);
                if (semester_list.status) {
                    setSemesters(semester_list.data);
                    setCurrent(semester_list.data[0]);
                    const res = await GetEvaluateTeacherBySemester(semester_list.data[0]['title'], jwt);
                    if (res.status) setEvaluate([res.data]);
                    else ToastError(t('toasts.fail'));
                }
                else ToastError('toasts.fail');
            }
            else navigate('/login');
        })();
    }, []);

    const handleDetail = (name) => {
        if (detail === name) setDetail(null);
        else setDetail(name);
    }

    const columnDisplay = (dataCell) => {
        return (
            <div className="flex items-center justify-center">
                <div className="flex-initial">{dataCell.value}</div>
                <Tooltip
                    className="text-right inline-block"
                    title={t('shared.detail')}
                    placement={'top'}
                    arrow
                >
                    <div onClick={() => handleDetail(dataCell.column.name)}>
                        <BiDetail className="block flex-initial ml-5" />
                    </div>
                </Tooltip>
            </div>
        )
    }

    const onValueChanged = async (data) => {
        const res = await GetEvaluateTeacherBySemester(data.value, GetItem(JWT, 'local'));
        if (res.status) {
            setEvaluate([res.data]);
            setCurrent(data.value)
        }
        else ToastError(t('toasts.fail'));
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4 mt-5 mx-5" style={{ display: 'block' }}>
                {semesters.length > 0 &&
                    <div className="absolute z-50">
                        {currentSemester &&
                            <SelectBox
                                dataSource={semesters}
                                onValueChanged={onValueChanged}
                                displayExpr="title"
                                valueExpr="title"
                                defaultValue={currentSemester['title']}
                            />}
                    </div>
                }
                <DataGrid
                    dataSource={evaluate}
                    columnAutoWidth={true}
                    allowColumnReordering={true}
                    allowColumnResizing={true}
                    showBorders={true}
                >
                    <ColumnChooser enabled={true} />
                    <Column
                        dataField="semester"
                        caption={t('user.semester')}
                        format="string"
                        alignment="center"
                    />
                    <Column caption={t('user.teacher.evaluate.standard')} alignment="center">
                        <Column caption={t('user.teacher.evaluate.workResult')} alignment="center">
                            <Column
                                dataField="course"
                                caption={t('shared.courses')}
                                format="decimal"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                            <Column
                                dataField="research"
                                caption={t('user.teacher.research')}
                                format="fixedPoint"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                            <Column
                                dataField="serve"
                                caption={t('user.teacher.evaluate.serve')}
                                format="decimal"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                        </Column>
                        <Column caption={t('user.teacher.evaluate.attitude')} alignment="center">
                            <Column
                                dataField="conscientious"
                                caption={t('user.teacher.evaluate.conscientious')}
                                format="decimal"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                            <Column
                                dataField="compliance"
                                caption={t('user.teacher.evaluate.compliance')}
                                format="decimal"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                            <Column
                                dataField="cooperate"
                                caption={t('user.teacher.evaluate.cooperate')}
                                format="decimal"
                                alignment="center"
                                cellRender={columnDisplay}
                            />
                        </Column>
                    </Column>
                </DataGrid>
                <div className="mt-5">
                    {detail === COURSE && <CourseEvaluate semester={currentSemester} />}
                    {detail === RESEARCH && <PublicationEvaluate />}
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Evaluate);
