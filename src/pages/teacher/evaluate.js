import DataGrid, { Column, ColumnChooser } from "devextreme-react/data-grid"
import { navigate } from "gatsby-link";
import React, { memo, useEffect, useState } from "react"
import { GetEvaluateTeacherBySemester } from "../../api/evaluate";
import { GetCurrentSemester } from "../../api/semester";
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { JWT } from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";

const Evaluate = () => {
    const [evaluate, setEvaluate] = useState(null);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt !== undefined) {
                // const res = await GetCurrentSemester(jwt);
                const res = await GetEvaluateTeacherBySemester('20201', jwt);
                if (res.status) setEvaluate(res.data);
                else ToastError('');
            }
            else navigate('/login');
        })();
    }, []);

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                <DataGrid
                    dataSource={evaluate}
                    columnAutoWidth={true}
                    allowColumnReordering={true}
                    showBorders={true}
                >
                    <ColumnChooser enabled={true} />
                    <Column
                        dataField="semeter"
                        caption="semeter"
                        format="string"
                    />
                    <Column caption="tieu chi">
                        <Column caption="ket qua cong viec">
                            <Column
                                dataField="course"
                                caption="Course"
                                format="fixedPoint"
                            />
                            <Column
                                dataField="research"
                                caption="Research"
                                format="fixedPoint"
                            />
                            <Column
                                dataField="serve"
                                caption="Serve"
                                format="fixedPoint"
                            />
                        </Column>
                        <Column caption="thai do lam viec">
                            <Column
                                dataField="conscientious"
                                caption="conscientious"
                                format="fixedPoint"
                            />
                            <Column
                                dataField="compliance"
                                caption="compliance"
                                format="fixedPoint"
                            />
                            <Column
                                dataField="cooperate"
                                caption="cooperate"
                                format="fixedPoint"
                            />
                        </Column>
                    </Column>
                </DataGrid>
            </div>
        </TeacherLayout>
    )
}

export default memo(Evaluate);
