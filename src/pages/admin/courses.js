import { DataGrid } from "devextreme-react";
import { Column, Export, HeaderFilter, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid";
import { formatMessage } from "devextreme/localization";
import React, { memo, useContext, useEffect } from "react"
import { GetCourseByAdmin } from "../../api/courses";
import AdminLayout from "../../components/shared/layout/AdminLayout"
import { JWT } from "../../constants/Common";
import { ClassEvent } from "../../constants/ContextEvent";
import ModalEvents from "../../constants/ModalEvents";
import { useClassDispatch, useClassSelector } from "../../contexts/ClassContext";
import ModalContext from "../../contexts/ModalContext";
import { GetItem } from "../../Storages/ClientStorage";
import { exportExcel } from "../../utils";

const Courses = () => {
    const courses = useClassSelector();
    const classDispatch = useClassDispatch();
    const { emitter } = useContext(ModalContext);

    useEffect(() => {
        (async () => {
            const class_list = await GetCourseByAdmin(GetItem(JWT, 'local'));
            if (class_list.status) {
                classDispatch({
                    'type': ClassEvent.INIT_CLASS,
                    'payload': class_list.data
                })
            }
        })();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleEditForm = (data) => emitter.emit(ModalEvents.COURSE_FORM_MODAL, data);

    const cellRender = (cell) => {
        return (
            <div className="underline text-blue-500 hover:text-blue-600"
                onClick={() => handleEditForm(cell.data)}>
                {formatMessage('edit')}
            </div>
        )
    }

    const onExporting = (e) => {
        e.component.beginUpdate();
        e.component.columnOption("id", "visible", false);
        exportExcel(e, 'course');
    }

    const onExported = (e) => {
        e.component.columnOption("id", "visible", true);
        e.component.endUpdate();
    }

    return (
        <AdminLayout>
            <DataGrid
                dataSource={courses}
                showBorders={true}
                onExporting={onExporting}
                onExported={onExported}
            >
                <Paging defaultPageSize={20} />
                <SearchPanel visible={true} />
                <Sorting mode="multiple" />
                <HeaderFilter visible={true} allowSearch={true} />
                <Export enabled={true} allowExportSelectedData={true} />
                <Column
                    dataField="name"
                    caption={formatMessage('nameCourse')}
                    width="30%"
                />
                <Column
                    dataField="courseId"
                    caption={formatMessage('courseId')}
                />
                <Column
                    dataField="weight"
                    caption={formatMessage('weight')}
                />
                <Column
                    dataField="tc"
                    caption={formatMessage('tc')}
                />
                <Column
                    dataField="program"
                    caption={formatMessage('program')}
                    width="25%"
                />
                <Column
                    dataField="id"
                    caption={formatMessage('edit')}
                    cellRender={cellRender}
                />
            </DataGrid>
        </AdminLayout>
    )
}

export default memo(Courses)
