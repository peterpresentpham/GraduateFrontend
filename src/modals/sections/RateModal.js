import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import ModalEvents from "../../constants/ModalEvents"
import { JWT } from "../../constants/Common"
import { GetAllQuestion } from '../../api/question'
import { GetItem } from "../../Storages/ClientStorage"
import { v4 as uuidv4 } from 'uuid';
import { isArray } from "lodash"
import { ToastError, ToastSuccess } from '../../components/shared/CustomToast';
import { CreateAnswer, EditAnswerByStudent, GetAnswerByStudent } from "../../api/answer"

const RateModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [question, setQuestion] = useState(null)
    const [check, setCheck] = useState([])
    const [edit, setEdit] = useState(false)
    const [loading, setLoading] = useState(false)

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.RATE_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                let res = await GetAnswerByStudent(data['courseMongoId'], data['classMongoId'], GetItem(JWT, 'local'));
                if (res.status) {
                    setQuestion(res.data)
                    setEdit(true)
                }
                else {
                    res = await GetAllQuestion(GetItem(JWT, 'local'));
                    if (res.status) {
                        setQuestion(res.data);
                        setEdit(false);
                    }
                }

            }
        })();
    }, [open]);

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
                        if (!!answers[j]['select']) {
                            _check[i] = {
                                "questionTitle": question[i]['title'],
                                "answersTitle": answers[j]['title']
                            }
                        }
                    }
                }
                setCheck(_check);
            }
        }
    }, [question, edit])

    const handleClick = (questionTitle, answerTitle, index) => {
        let _check = check;
        _check[index] = {
            'questionTitle': questionTitle,
            'answersTitle': answerTitle
        }
        setCheck(_check);
    }

    const onSubmit = async () => {
        if (isArray(check)) {
            let length = check.length;
            for (var i = 0; i < length; i++) {
                if (!check[i]) {
                    return ToastError(t('toasts.courseEvalute'));
                }
            }
        }
        setLoading(true);
        let res;
        if (!edit) {
            const dataAnswer = {
                'courseId': data['courseMongoId'],
                'classId': data['classMongoId'],
                'answersDetail': check
            }
            res = await CreateAnswer(dataAnswer, GetItem(JWT, 'local'));
        }
        else res = await EditAnswerByStudent(data['courseMongoId'], data['classMongoId'], check, GetItem(JWT, 'local'));
        if (res.status) {
            ToastSuccess('success');
            setLoading(false)
            modalRef.current.handleClose()
        }
        else {
            ToastError('fail');
            setLoading(false)
        }
    }

    const submitAction = (
        <>
            <button className="p-2 border-2 text-white rounded flex-shrink-0 ml-2 bg-red-700 border-red-700"
                type="submit" onClick={() => onSubmit()}>
                {loading ? t("button.loading") : !!edit ? t('button.edit') : t('shared.send')}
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
            title={`${t('modal.course.title')}: ${data ? data.name : null} / ${t('modal.course.teacherName')}: ${data ? data.teacherName : null}`}
            style={{ width: '90%', maxHeight: '650px' }}
        >
            {question ? question.map((element, index) => {
                return (
                    <div id={uuidv4()}>
                        <p className="font-bold text-justify">
                            {`${t('shared.question')} ${index + 1}: `}
                            <span className="text-black">{`${element.title}?`}</span>
                        </p>
                        <p className="text-justify">
                            {element.answers.map((answer, i) => {
                                if (edit && answer.select == true) {
                                    return (
                                        <div className="flex items-center">
                                            <input defaultChecked id={`${index}-${i}`} type="radio" name={element.title} value={answer.title} onClick={() => handleClick(element.title, answer.title, index)} />
                                            <label className="ml-2" htmlFor={i}>{answer.title}</label><br />
                                        </div>
                                    )
                                }
                                else return (
                                    <div className="flex items-center">
                                        <input id={`${index}-${i}`} type="radio" name={element.title} value={answer.title} onClick={() => handleClick(element.title, answer.title, index)} />
                                        <label className="ml-2" htmlFor={i}>{answer.title}</label><br />
                                    </div>
                                )
                            })}
                        </p>
                    </div>
                )
            }) : null}
        </BaseModal>
    )
}

export default memo(RateModal)
