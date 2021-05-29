import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { GetFeedbackByTeacherClass, GetStatisticByTeacherClass } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"
import CustomPie from "../../components/customchar/CustomPie";
import CustomBar from "../../components/customchar/CustomBar";
import { TabPanel } from 'devextreme-react/tab-panel';
import List from 'devextreme-react/list';
import { formatMessage } from "devextreme/localization"
import { GetLastDate } from "../../utils"
import { useTranslation } from "react-i18next"

const CoursesChartModal = () => {
    const { t } = useTranslation();
    const modalRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [studentStatistic, setStudentStatistic] = useState([])
    const [answerStatistic, setAnswerStatistic] = useState([])
    const [feedback, setFeedback] = useState([])

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSES_CHART_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const result = await GetStatisticByTeacherClass(data['classMongoId'], GetItem(JWT, 'local'));
                if (result.status) {
                    let tempArray = [0, 0, 0, 0]
                    result.data.student.forEach((element, index) => {
                        if (element >= 1 && element < 2) tempArray[0] += 1;
                        else if (element >= 2 && element < 3) tempArray[1] += 1;
                        else if (element >= 3 && element < 4) tempArray[2] += 1;
                        else tempArray[3] += 1;
                    })
                    setStudentStatistic([{
                        'course': formatMessage('oneTwo'),
                        'value': tempArray[0]
                    }, {
                        'course': formatMessage('twoThree'),
                        'value': tempArray[1]
                    }, {
                        'course': formatMessage('threeFour'),
                        'value': tempArray[2]
                    }, {
                        'course': formatMessage('fourFive'),
                        'value': tempArray[3]
                    }])
                    setAnswerStatistic(result.data.answer)
                }
                else ToastError(result.data.message);

                const result1 = await GetFeedbackByTeacherClass(data['classMongoId'], GetItem(JWT, 'local'));
                if (result1.status) {
                    setFeedback(result1.data);
                }
                else ToastError(result1.data.message)
            }
        })();
    }, [open]);

    const onDestroy = () => {
        setData(null)
    }

    const renderListItem = (item) => {
        debugger
        const update_at = GetLastDate(item.update_at, t);
        console.log(update_at);

        return (
            <div className="grid grid-cols-4 gap-2">
                <div className="col-span-3">{item.feedback}</div>
                <div className="col-span-1 text-right">{update_at}</div>
            </div>
        );
    }

    const renderTitle = (data) => {
        return (
            <div>
                <p>{data.title}</p>
            </div>
        );
    }

    const renderItem = (content) => {
        if (content.count == 1) {
            return (
                <CustomPie
                    dataSource={content.data}
                    title={formatMessage('studentCategory')}
                    argumentField='course'
                    valueField='value'
                />
            )
        }
        else if (content.count == 2) {
            return (
                <CustomBar
                    dataSource={content.data}
                    text={formatMessage('answerCategory')}
                    argumentField='count'
                    valueField='score'
                    nameField='count'
                />
            )
        }
        else {
            return (
                <List
                    dataSource={content.data}
                    height="100%"
                    itemRender={renderListItem}
                />
            )
        }
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${formatMessage('course')}: ${data ? data.name : null}`}
            style={{ width: '50%' }}
            cancelTitle={formatMessage('close')}
        >
            <div style={{ height: '480px' }}>
                <TabPanel
                    items={[{
                        'count': 1,
                        'title': formatMessage('studentCategory'),
                        'data': studentStatistic
                    }, {
                        'count': 2,
                        'title': formatMessage('answerCategory'),
                        'data': answerStatistic
                    }, {
                        'count': 3,
                        'title': formatMessage('feedback'),
                        'data': feedback
                    }]}
                    itemTitleRender={renderTitle}
                    itemRender={renderItem}
                />
            </div>
        </BaseModal>
    )
}

export default memo(CoursesChartModal);
