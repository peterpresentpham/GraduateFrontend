import { v4 as uuidv4 } from 'uuid';
import { isArray } from "lodash"
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import { JWT } from "../../constants/Common"
import { GetQuestionByCourse } from '../../api/question'
import { GetItem } from "../../Storages/ClientStorage"
import { ToastError, ToastSuccess } from '../../components/shared/CustomToast';
import { UpdateAnswerByStudent, GetAnswerByStudent } from "../../api/answer"
import TextareaInput from '../../components/shared/input/TextareaInput'
import * as styles from '../BaseModal.module.css'
import { formatMessage } from 'devextreme/localization';

const RateModal = () => {
    const modalRef = useRef(null)

    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [question, setQuestion] = useState([])
    const [feedback, setFeedback] = useState('')
    const [check, setCheck] = useState([])
    const [edit, setEdit] = useState(false)
    const [loading, setLoading] = useState(false)
    const [level, setLevel] = useState([styles.low, styles.normal, styles.urgent, styles.high, styles.veryhigh])

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.RATE_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter]) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        (async () => {
            if (open) {
                let res = await GetAnswerByStudent(data['manageId'], GetItem(JWT, 'local'));
                if (res.status) {
                    setQuestion(res.data.question);
                    setFeedback(res.data.feedback);
                    setEdit(true);
                }
                else {
                    res = await GetQuestionByCourse(data['courseMongoId'], GetItem(JWT, 'local'));
                    if (res.status) {
                        setQuestion(res.data.question);
                        setFeedback(res.data.feedback);
                        setEdit(false);
                    }
                }
            }
        })();
    }, [open, data]);

    useEffect(() => {
        if (isArray(question)) {
            if (!edit) setCheck(new Array(question.length));
            else {
                var questionLength = question.length;
                let _check = new Array(questionLength);
                for (var i = 0; i < questionLength; i++) {
                    const answers = question[i]['answers'];
                    var length = answers.length;
                    for (var j = 0; j < length; j++) {
                        if (!!answers[j]['selected']) _check[i] = {
                            'answer_id': answers[j]['id'],
                            'question_id': question['id']
                        }
                    }
                }
                setCheck(_check);
            }
        }
    }, [question, edit])

    const handleClick = (answerId, questionId, index) => {
        let _check = check;
        _check[index] = {
            'answer_id': answerId,
            'question_id': questionId
        };
        setCheck(_check);
    }

    const onChangedFeedback = (e) => {
        setFeedback(e.target.value);
    }

    const onSubmit = async () => {
        if (isArray(check)) {
            let length = check.length;
            for (var i = 0; i < length; i++) {
                if (!check[i]) return ToastError(formatMessage('courseEvaluate'));
            }
        }
        setLoading(true);
        const res = await UpdateAnswerByStudent(data['manageId'], {
            'answers_object_list': check,
            'feedback': feedback
        }, GetItem(JWT, 'local'));
        if (res.status) {
            ToastSuccess(formatMessage('success'));
            setLoading(false)
            modalRef.current.handleClose()
        }
        else {
            ToastError(formatMessage('fail'));
            setLoading(false)
        }
    }

    const submitAction = (
        <>
            <button className="p-2 border-2 text-white rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 focus:outline-none"
                type="submit" onClick={() => onSubmit()}>
                {loading ? formatMessage("loading") : !!edit ? formatMessage('edit') : formatMessage('send')}
            </button>
        </>
    )

    const onDestroy = () => {
        setData(null)
        setCheck([])
        setEdit(false)
    }

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${formatMessage('course')}: ${data ? data.name : null} / ${formatMessage('teacherName')}: ${data ? data.teacherName : null}`}
            style={{ width: '90%', maxHeight: '650px' }}
        >
            {question?.map((element, index) => {
                return (
                    <div id={uuidv4()}>
                        <p className="font-bold text-justify">
                            {`${formatMessage('question')} ${index + 1}: `}
                            <span className="text-black">{`${element.title}?`}</span>
                        </p>
                        <p className="text-justify">
                            {element.answers?.map((answer, i) => {
                                if (edit && answer.selected === true) {
                                    return (
                                        <div className="flex items-center">
                                            <input id={`${index}-${i}`} type="radio" defaultChecked
                                                className={level[i]}
                                                style={{ width: '20px', height: '20px' }}
                                                name={element.title}
                                                value={answer.title}
                                                onClick={() => handleClick(answer.id, element.id, index)}
                                            />
                                            <label className="ml-4" htmlFor={i}>{answer.title}</label><br />
                                        </div>
                                    )
                                }
                                else return (
                                    <div className="flex items-center">
                                        <input id={`${index}-${i}`} type="radio"
                                            className={level[i]}
                                            style={{ width: '20px', height: '20px' }}
                                            name={element.title}
                                            value={answer.title}
                                            onClick={() => handleClick(answer.id, element.id, index)}
                                        />
                                        <label className="ml-4" htmlFor={i}>{answer.title}</label><br />
                                    </div>
                                )
                            })}
                        </p>
                    </div>
                )
            })}
            <p className="font-bold text-justify">
                {`${formatMessage('question')} ${question.length + 1}: `}
                <span className="text-black">{`${formatMessage('yourFeedback')}?`}</span>
            </p>
            <TextareaInput
                rows={4}
                value={feedback}
                onChange={onChangedFeedback}
            />
        </BaseModal>
    )
}

export default memo(RateModal)
