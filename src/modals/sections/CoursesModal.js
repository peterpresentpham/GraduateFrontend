import React, { memo, useContext, useEffect, useRef, useState } from "react"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ReadonlyInput from '../../components/shared/input/ReadonlyInput'
import { formatMessage } from "devextreme/localization"

const CoursesModal = () => {
    const modalRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSES_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${formatMessage('course')}: ${data ? data.name : null}`}
            style={{ width: '90%' }}
            cancelTitle={formatMessage('close')}
        >
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <ReadonlyInput
                        label={formatMessage("nameCourse")}
                        className="col-span-4"
                        value={data.name}
                    />
                    {/* <ReadonlyInput
                        label={formatMessage('teacherName')}
                        className="col-span-2"
                        value={data.teacherName}
                    /> */}
                    <ReadonlyInput
                        label={formatMessage("courseId")}
                        className="col-span-2"
                        value={data.courseId}
                    />
                    <ReadonlyInput
                        label={formatMessage("classId")}
                        className="col-span-2"
                        value={data.classId}
                    />
                    <ReadonlyInput
                        label={formatMessage("semester")}
                        className="col-span-2"
                        value={data.semester}
                    />
                    <ReadonlyInput
                        label={formatMessage("program")}
                        className="col-span-2"
                        value={data.program}
                    />
                </div> : null}
        </BaseModal>
    )
}

export default memo(CoursesModal);
