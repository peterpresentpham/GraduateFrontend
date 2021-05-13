import { DataGrid } from "devextreme-react"
import { Column, Editing, PatternRule, RequiredRule, SearchPanel } from "devextreme-react/data-grid"
import { formatMessage } from "devextreme/localization"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { GetDetailClassForTeacher, UpdateClassScoreByTeacher } from "../../api/classApi"
import { ToastError, ToastSuccess } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import { exportExcel, handleKeyUp } from "../../utils"
import { Backdrop, Fade, Modal } from "@material-ui/core"
import * as styles from '../BaseModal.module.css'
import { MdClose } from "react-icons/md"
import { isEqual, cloneDeep } from 'lodash'

const StudentList = () => {
    const dataGridRef = useRef(null)
    const modalRef = useRef(null)

    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [detail, setDetail] = useState([])
    const [origin, setOrigin] = useState([])
    const [hideActions, setHide] = useState(true)
    const [loading, setLoading] = useState(false);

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
                    setDetail(res.data.students)
                    setOrigin(cloneDeep(res.data.students))
                }
                else ToastError(res.data)
            }
        })();
    }, [open]);

    const onDestroy = () => {
        setData(null)
    }

    const handleClose = () => {
        setOpen(false)

        setTimeout(() => {
            onDestroy()
        }, 250)
    }

    const onSubmit = async () => {
        setLoading(true);
        const res = await UpdateClassScoreByTeacher(data['classMongoId'], detail, GetItem(JWT, 'local'))
        if (res.status) {
            setOpen(false);
            ToastSuccess('cập nhật điểm thành công');
        }
        else ToastError('cập nhật điểm không thành công');
        setLoading(false);
    }

    const onSaved = () => {
        if (isEqual(detail, origin)) setHide(true);
        else setHide(false);
    }

    return (
        <Modal
            ref={modalRef}
            open={open}
            closeAfterTransition
            onClose={handleClose}
            className={styles.root}
            BackdropComponent={Backdrop}
        >
            <Fade in={open}>
                <div className={styles.modal} style={{ width: '90%', maxHeight: '650px' }}>
                    <div className={styles.title}>
                        <h2>{`${formatMessage('studentList')}: ${data ? data.name : null}`}</h2>
                        <MdClose
                            size="18"
                            tabIndex="0"
                            onClick={() => handleClose()}
                            onKeyUp={(e) => handleKeyUp(e, handleClose)}
                        />
                    </div>
                    <div className={styles.body}>
                        <DataGrid
                            ref={dataGridRef}
                            dataSource={detail}
                            showBorders={true}
                            onExporting={exportExcel}
                            showBorders
                            repaintChangesOnly
                            onSaved={onSaved}
                        >
                            <Editing
                                mode="batch"
                                allowUpdating
                            />
                            <SearchPanel visible={true} />
                            <Column
                                dataField="student_id"
                                caption={formatMessage('studentId')}
                                allowEditing={false}
                            />
                            <Column
                                dataField="name"
                                caption={formatMessage('name')}
                                allowEditing={false}
                            />
                            <Column
                                dataField="className"
                                caption={formatMessage('class')}
                                dataType="string"
                                allowEditing={false}
                            />
                            <Column
                                dataField="course"
                                caption={formatMessage('course')}
                                dataType="string"
                                allowEditing={false}
                            />
                            <Column
                                dataField="school"
                                caption={formatMessage('school')}
                                dataType="string"
                                allowEditing={false}
                            />
                            <Column
                                dataField="processScore"
                                caption={formatMessage('processScore')}
                                dataType="number"
                            >
                                <PatternRule
                                    message={'Điểm số trong khoảng từ 0 đến 10'}
                                    pattern={/^([0-9]|10)$/}
                                />
                            </Column>
                            <Column
                                dataField="finalScore"
                                caption={formatMessage('finalScore')}
                                dataType="number"
                            >
                                <PatternRule
                                    message={'Điểm số trong khoảng từ 0 đến 10'}
                                    pattern={/^([0-9]|10)$/}
                                />
                            </Column>
                        </DataGrid>
                    </div>
                    <div className={styles.actions}>
                        <button outline className="p-2 border-2 rounded flex-shrink-0 ml-2 bg-gray-300 border-gray-300 focus:outline-none"
                            onClick={() => handleClose()}>
                            {formatMessage("close")}
                        </button>
                        {!hideActions &&
                            <button className="p-2 border-2 text-white rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 focus:outline-none"
                                type="submit" onClick={() => onSubmit()}>
                                {loading ? formatMessage("loading") : formatMessage('edit')}
                            </button>}
                    </div>
                </div>
            </Fade>
        </Modal>
    )
}

export default memo(StudentList);
