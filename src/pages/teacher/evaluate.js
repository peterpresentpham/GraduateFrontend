import DataGrid, { Column } from "devextreme-react/data-grid"
import { Button } from 'devextreme-react/button';
import { navigate } from "gatsby-link";
import React, { memo, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetEvaluateTeacherBySemester } from "../../api/evaluate";
import { GetAllSemesters } from '../../api/semester';
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { JWT } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import { BiDetail } from 'react-icons/bi';
import { Tooltip } from "@material-ui/core";
import { SelectBox } from "devextreme-react";
import cx from 'classnames'
import * as styles from './teacher.module.css'
import CustomLine from "../../components/customchar/CustomLine";

const series = [
    { value: 'conscientious', name: 'conscientious' },
    { value: 'compliance', name: 'compliance' },
    { value: 'cooperate', name: 'cooperate' },
    { value: 'serve', name: 'serve' },
    { value: 'course', name: 'course' }
];

const abc = [
    {
        "teacher_id": "608597dcdec85fdc9be29385",
        "conscientious": 0.5,
        "compliance": 0.6,
        "cooperate": 0.4,
        "serve": 0.1,
        "course": 2.507,
        "id": "609111717c45dfce2041147c",
        "semester": "20201"
    },
    {
        "teacher_id": "608597dcdec85fdc9be29385",
        "conscientious": 0.6,
        "compliance": 0.4,
        "cooperate": 0.9,
        "serve": 1,
        "course": 3.507,
        "id": "609111717c45dfce2041147c",
        "semester": "20192"
    },
    {
        "teacher_id": "608597dcdec85fdc9be29385",
        "conscientious": 0.7,
        "compliance": 0.46,
        "cooperate": 0.1,
        "serve": 1.5,
        "course": 4.507,
        "id": "609111717c45dfce2041147c",
        "semester": "20191"
    }
]

const Evaluate = () => {
    const { t } = useTranslation();
    const startSelect = useRef(null);
    const endSelect = useRef(null);

    const [evaluate, setEvaluate] = useState(null);
    const [semesters, setSemesters] = useState([]);
    const [open, setOpen] = useState(false);
    const [style, setStyle] = useState([cx("h-0 invisible", styles.container, 'grid grid-rows-2 gap-2'),
    cx("visible", styles.container, 'grid grid-rows-2 gap-2')])
    const [isSingle, setSingle] = useState(true);
    const [detail, setDetail] = useState(null);
    const [dataTemp, setTemp] = useState(new Array(2));
    const [data, setData] = useState(new Array(2));

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                let semester_list = await GetAllSemesters(jwt);
                if (semester_list.status) {
                    setSemesters(semester_list.data);
                    setData([semester_list.data[0], undefined]);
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

    const onValueChanged = async (data, flag) => {
        // const res = await GetEvaluateTeacherBySemester(data.value, GetItem(JWT, 'local'));
        // if (res.status) {
        //     setEvaluate([res.data]);
        //     setCurrent(data.value)
        // }
        // else ToastError(t('toasts.fail'));
        let tempArray = dataTemp;
        if (flag === 'start') tempArray[0] = data.value;
        else tempArray[1] = data.value;
    }

    const onFilterclick = () => {
        setOpen(!open);
    }

    const onOkClick = () => {
        if (isSingle) {
            let _temp = dataTemp;
            setTemp[_temp[0], undefined];
            setData[_temp[0], undefined];
        }
        else if (dataTemp[1] == undefined) {
            ToastError('error');
            return;
        }
        else setData(dataTemp);
        setOpen(false);
    }

    const onCancelClick = () => {
        if (data[1] == undefined) {
            setSingle(true);
        }
        startSelect.current.setValue(data[0])
        endSelect.current.setValue(data[1])
        console.log(startSelect);
        setOpen(false);
    }

    const onSwitchClick = () => {
        setSingle(!isSingle);
    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4 mt-5 mx-5" style={{ display: 'block' }}>
                {semesters.length > 0 &&
                    <div className="z-50">
                        <Button
                            width={120}
                            text={data[0]?.title}
                            type="success"
                            stylingMode="contained"
                            onClick={onFilterclick}
                        />
                        <div className={open ? style[1] : style[0]}>
                            <div className="row-span-1">
                                <Button
                                    type="success"
                                    stylingMode="contained"
                                    text={t('shared.filter')}
                                    onClick={onSwitchClick}
                                    className="mr-5"
                                />
                                <Button
                                    type="danger"
                                    text="OK"
                                    onClick={onOkClick}
                                    className="mr-2"
                                />
                                <Button
                                    type="normal"
                                    text={t('button.cancel')}
                                    onClick={onCancelClick}
                                />
                            </div>
                            <div className="row-span-1 flex">
                                <div className="flex-initial">
                                    <label>{isSingle ? t('modal.course.semester') : t('user.teacher.evaluate.startSemester')}</label>
                                    <SelectBox
                                        ref={startSelect}
                                        dataSource={semesters}
                                        onValueChanged={(e) => onValueChanged(e, 'start')}
                                        displayExpr="title"
                                        valueExpr="title"
                                        defaultValue={data[0]?.title}
                                    />
                                </div>
                                <div className="flex-initial ml-5" style={isSingle || !open ? { visibility: 'hidden' } : { visibility: 'visible' }}>
                                    <label>{t('user.teacher.evaluate.endSemester')}</label>
                                    <SelectBox
                                        ref={endSelect}
                                        dataSource={semesters}
                                        onValueChanged={(e) => onValueChanged(e, 'end')}
                                        displayExpr="title"
                                        valueExpr="title"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                }
                <div className="my-5">
                    <CustomLine
                        dataSource={abc}
                        seriesSource={series}
                        argumentField={'semester'}
                    />
                </div>
                <div className="mt-5">
                    <DataGrid
                        dataSource={evaluate}
                        columnAutoWidth={true}
                        allowColumnReordering={true}
                        allowColumnResizing={true}
                        showBorders={true}
                    >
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
                </div>
            </div>
        </TeacherLayout >
    )
}

export default memo(Evaluate);
