import { DataGrid } from "devextreme-react"
import { Column, GroupPanel, SearchPanel } from "devextreme-react/data-grid"
import { formatMessage } from "devextreme/localization"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { GetDetailClassForTeacher } from "../../api/classApi"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import { exportExcel } from "../../utils"
import BaseModal from "../BaseModal"

const StudentList = () => {
    const modalRef = useRef(null)
    const dataGridRef = useRef(null)

    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [detail, setDetail] = useState(null)
    const [collapsed, setCollapsed] = useState(false);
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.STUDENT_LIST_COURSE, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const res = await GetDetailClassForTeacher(data['classMongoId'], GetItem(JWT, 'local'))
                if (res.status) {
                    setDetail(res.data)
                }
                else ToastError(res.data)
            }
        })();
    }, [open]);

    const onContentReady = (e) => {
        if (collapsed) {
            e.component.expandRow(['EnviroCare']);
            setCollapsed(true);
        }
    }

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            // action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            // title={`${formatMessage('course')}: ${data ? data.name : null} / ${formatMessage('teacherName')}: ${data ? data.teacherName : null}`}
            style={{ width: '90%', maxHeight: '650px' }}
        >
            <DataGrid
                ref={dataGridRef}
                dataSource={detail?.students}
                allowColumnReordering={true}
                allowColumnResizing={true}
                showBorders={true}
                onContentReady={onContentReady}
                onExporting={exportExcel}
                columnAutoWidth={true}
            >
                <SearchPanel visible={true} />
                <Column dataField="name" caption={formatMessage('name')} groupIndex={0} />
                <Column dataField="className" caption={formatMessage('class')} dataType="string" />
                <Column dataField="course" caption={formatMessage('course')} dataType="string" />
                <Column dataField="school" caption={formatMessage('school')} dataType="string" />
                <Column dataField="processScore" caption={formatMessage('processScore')} dataType="number" />
                <Column dataField="finalScore" caption={formatMessage('finalScore')} dataType="number" />
            </DataGrid>
        </BaseModal>
    )
}

export default memo(StudentList);
