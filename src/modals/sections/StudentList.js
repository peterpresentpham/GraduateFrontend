import { Button, DataGrid } from "devextreme-react"
import { Column, Editing, Export, PatternRule, SearchPanel, Sorting } from "devextreme-react/data-grid"
import { formatMessage } from "devextreme/localization"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { GetDetailClassForTeacher, UpdateClassScoreByTeacher } from "../../api/classApi"
import { ToastError, ToastSuccess } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import { exportExcel, handleKeyUp } from "../../utils"
import { isEmpty, findIndex, isEqual, cloneDeep } from "lodash";
import { Backdrop, Fade, Modal } from "@material-ui/core"
import * as styles from '../BaseModal.module.css'
import { MdClose } from "react-icons/md"
import * as ExcelJS from 'exceljs/dist/exceljs.min.js'
import { useTranslation } from "react-i18next"

const StudentList = () => {
    const { t } = useTranslation();
    const modalRef = useRef(null)
    const fileRef = useRef(null)

    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [detail, setDetail] = useState([])
    const [origin, setOrigin] = useState([])
    const [hideActions, setHide] = useState(true)
    const [loading, setLoading] = useState(false);

    const [fileData, setFileData] = useState(null);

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

    useEffect(() => {
        if (!isEmpty(fileData)) {
            const temp = detail.map((element, index) => {
                index = findIndex(fileData, (item) => {
                    const check1 = element['name'] == item['name'];
                    const check2 = element['className'] == item['className'];
                    const check3 = element['course'] == item['course'];
                    const check4 = element['school'] == item['school'];
                    const check5 = element['student_id'] == item['student_id']
                    return check1 && check2 && check3 && check4 && check5;
                });
                if (index == -1) return element;
                else {
                    fileData[index]['id'] = element['id'];
                    return fileData[index];
                }
            })
            setDetail(temp);
            if (isEqual(temp, origin)) setHide(true);
            else setHide(false);
        }
    }, [fileData])

    const onDestroy = () => {
        setData(null);
        setHide(true);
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
            ToastSuccess(t('updateScoreSuccess'));
        }
        else ToastError(t('updateScoreFail'));
        setLoading(false);
    }

    const onSaved = () => {
        if (isEqual(detail, origin)) setHide(true);
        else setHide(false);
    }

    const importFileChange = (event) => {
        var input = event.target;
        const workbook = new ExcelJS.Workbook();
        const reader = new FileReader()
        reader.readAsArrayBuffer(input.files[0])

        reader.onload = () => {
            const buffer = reader.result;
            workbook.xlsx.load(buffer).then(wb => {
                var count = 0
                var elementArray = []
                var result = []
                wb.worksheets[0].eachRow((row, rowIndex) => {
                    if (count == 0) {
                        row.values.forEach((element, index) => {
                            if (element == formatMessage('studentId')) elementArray.push('student_id')
                            else if (element == formatMessage('name')) elementArray.push('name')
                            else if (element == formatMessage('class')) elementArray.push('className')
                            else if (element == formatMessage('course')) elementArray.push('course')
                            else if (element == formatMessage('school')) elementArray.push('school')
                            else if (element == formatMessage('processScore')) elementArray.push('processScore')
                            else if (element == formatMessage('finalScore')) elementArray.push('finalScore')
                        })
                    }
                    else {
                        let resultElement = {}
                        let count1 = 0;
                        row.values.forEach((element, index) => {
                            resultElement[elementArray[count1]] = element;
                            count1++;
                        })
                        result.push(resultElement);
                    }
                    count++;
                })
                setFileData(result);
            })
        }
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
                        <div className="absolute z-10 mt-8">
                            {data?.is_current &&
                                <Button
                                    id='importButton'
                                    text={formatMessage('importExcel')}
                                    onClick={() => fileRef.current.click()}
                                />}
                            <input ref={fileRef} type='file' id='file'
                                onChange={importFileChange}
                                className="hidden"
                            />
                        </div>
                        <DataGrid
                            dataSource={detail}
                            showBorders={true}
                            onExporting={e => exportExcel(e, 'student-list')}
                            showBorders
                            repaintChangesOnly
                            onSaved={onSaved}
                        >
                            <Sorting mode="multiple" />
                            <Editing
                                mode="batch"
                                allowUpdating={data?.is_current ? data?.is_current : false}
                            />
                            <SearchPanel visible={true} />
                            <Column
                                dataField="student_id"
                                caption={formatMessage('studentId')}
                                allowEditing={false}
                                alignment="left"
                                width="8%"
                            />
                            <Column
                                dataField="name"
                                caption={formatMessage('name')}
                                allowEditing={false}
                                defaultSortOrder="asc"
                                width="20%"
                            />
                            <Column
                                dataField="className"
                                caption={formatMessage('class')}
                                dataType="string"
                                allowEditing={false}
                            />
                            <Column
                                dataField="course"
                                caption={formatMessage('_course')}
                                dataType="string"
                                allowEditing={false}
                                width="10%"
                            />
                            <Column
                                dataField="school"
                                caption={formatMessage('school')}
                                dataType="string"
                                allowEditing={false}
                                width="20%"
                            />
                            <Column
                                dataField="processScore"
                                caption={formatMessage('processScore')}
                                dataType="number"
                                width="10%"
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
                                width="10%"
                            >
                                <PatternRule
                                    message={'Điểm số trong khoảng từ 0 đến 10'}
                                    pattern={/^([0-9]|10)$/}
                                />
                            </Column>
                            <Export enabled={true} allowExportSelectedData={true} />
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
