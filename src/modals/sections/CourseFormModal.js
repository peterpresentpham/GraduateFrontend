import { formatMessage } from "devextreme/localization";
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetQuestionByCourse, UpdateQuestionByCourse } from "../../api/question";
import { ToastError, ToastSuccess } from "../../components/shared/CustomToast";
import { DELETE_ANSWER, DELETE_QUESTION, JWT } from "../../constants/Common";
import ModalEvents from "../../constants/ModalEvents";
import ModalContext from "../../contexts/ModalContext";
import { GetItem } from "../../Storages/ClientStorage";
import Input from '../../components/shared/input/Input';
import BaseModal from "../BaseModal"
import Button from "../../components/shared/button/Button";
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { RiDeleteBin5Fill } from 'react-icons/ri';
import { FaFileExport } from 'react-icons/fa';
import { AiOutlineAppstoreAdd } from 'react-icons/ai';
import * as styles from '../BaseModal.module.css';
import cx from 'classnames';
import saveAs from 'file-saver';
import { useQuestionDispatch, useQuestionSelector } from "../../contexts/QuestionContext";
import { QuestionEvent } from "../../constants/ContextEvent";
import * as ExcelJS from 'exceljs/dist/exceljs.min.js'

const QuestionElement = ({ data, index, isFirst = false, isLast = false }) => {
    const [element, setelement] = useState(null);
    const [count, setCount] = useState(null);
    const questionDispatch = useQuestionDispatch();

    useEffect(() => {
        setelement(data);
        setCount(index);
    }, [data, index]) // eslint-disable-line react-hooks/exhaustive-deps

    const onQuestionTitleChange = (index, value) => {
        questionDispatch({
            'type': QuestionEvent.CHANGE_QUESTION_TITLE,
            'payload': {
                'index': index,
                'value': value
            }
        })
    }

    const onAnswerTitleChange = (questionIndex, answerIndex, value) => {
        questionDispatch({
            'type': QuestionEvent.CHANGE_ANSWER_TITLE,
            'payload': {
                'questionIndex': questionIndex,
                'answerIndex': answerIndex,
                'value': value
            }
        })
    }

    const onAnswerScoreChange = (questionIndex, answerIndex, value) => {
        questionDispatch({
            'type': QuestionEvent.CHANGE_ANSWER_SCORE,
            'payload': {
                'questionIndex': questionIndex,
                'answerIndex': answerIndex,
                'value': value
            }
        })
    }

    const handleQuestionMoveUp = (index) => {
        questionDispatch({
            'type': QuestionEvent.ON_MOVE_QUESTION_UP,
            'payload': { 'index': index }
        })
    };

    const handleQuestionMoveDown = (index) => {
        questionDispatch({
            'type': QuestionEvent.ON_MOVE_QUESTION_DOWN,
            'payload': { 'index': index }
        })
    };

    const handleQuestionDelete = (questionIndex) => {
        questionDispatch({
            'type': QuestionEvent.DELETE_QUESTION,
            'payload': { 'questionIndex': questionIndex }
        })
    }

    const handleAnswerMoveUp = (questionIndex, answerIndex) => {
        questionDispatch({
            'type': QuestionEvent.ON_MOVE_ANSWER_UP,
            'payload': {
                'questionIndex': questionIndex,
                'answerIndex': answerIndex
            }
        })
    };

    const handleAnswerMoveDown = (questionIndex, answerIndex) => {
        questionDispatch({
            'type': QuestionEvent.ON_MOVE_ANSWER_DOWN,
            'payload': {
                'questionIndex': questionIndex,
                'answerIndex': answerIndex
            }
        })
    };

    const handleAnswerDelete = (questionIndex, answerIndex) => {
        questionDispatch({
            'type': QuestionEvent.DELETE_ANSWER,
            'payload': {
                'questionIndex': questionIndex,
                'answerIndex': answerIndex
            }
        })
    }

    const handleAnswerAdd = (questionIndex) => {
        questionDispatch({
            'type': QuestionEvent.ADD_ANSWER,
            'payload': { 'questionIndex': questionIndex }
        })
    }

    return (
        <>
            {element &&
                <div className="p-5 my-3 border-2 border-gray-100 bg-gray-100 block rounded-md">
                    <div className="grid grid-cols-5 gap-4">
                        <Input value={element.title}
                            onChange={(e) => onQuestionTitleChange(count, e.target.value)}
                            className="col-span-4"
                        />
                        <div className="flex col-span-1 py-2 mt-1 justify-center border-gray-300 rounded-md border-2">
                            <Button className={styles.buttonFunction}
                                isDisabled={isLast}
                                icon={IoIosArrowDown}
                                onClick={() => handleQuestionMoveDown(count)}
                            />
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                isDisabled={isFirst}
                                icon={IoIosArrowUp}
                                onClick={() => handleQuestionMoveUp(count)}
                            />
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                icon={RiDeleteBin5Fill}
                                onClick={() => handleQuestionDelete(count)}
                            />
                        </div>
                    </div>
                    <div>
                        {element.answers.map((answer, index) => {
                            const length = element.answers.length;

                            return (
                                <>
                                    {answer['status'] !== DELETE_ANSWER &&
                                        <div className="grid grid-cols-5 gap-4">
                                            <Input value={answer.title}
                                                onChange={(e) => onAnswerTitleChange(count, index, e.target.value)}
                                                className="col-span-2"
                                            />
                                            <Input value={answer.score} type="number"
                                                onChange={(e) => onAnswerScoreChange(count, index, e.target.value)}
                                                className="col-span-2"
                                            />
                                            <div className="flex col-span-1 py-2 mt-1 justify-center border-gray-300 rounded-md border-2">
                                                <Button className={styles.buttonFunction}
                                                    isDisabled={index === length - 1}
                                                    icon={IoIosArrowDown}
                                                    onClick={() => handleAnswerMoveDown(count, index)}
                                                />
                                                <Button className={cx(styles.buttonFunction, 'ml-3')}
                                                    isDisabled={index === 0}
                                                    icon={IoIosArrowUp}
                                                    onClick={() => handleAnswerMoveUp(count, index)}
                                                />
                                                <Button className={cx(styles.buttonFunction, 'ml-3')}
                                                    icon={RiDeleteBin5Fill}
                                                    onClick={() => handleAnswerDelete(count, index)}
                                                />
                                            </div>
                                        </div>}
                                </>
                            )
                        })}
                        <div>
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                icon={AiOutlineAppstoreAdd}
                                onClick={() => handleAnswerAdd(count)}
                            />
                        </div>
                    </div>
                </div>}
        </>
    )
}

const CourseFormModal = () => {
    const modalRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [data, setData] = useState(null);
    const [count, setCount] = useState(0);
    const question = useQuestionSelector();
    const [loading, setLoading] = useState(false);
    const questionDispatch = useQuestionDispatch();
    const { t } = useTranslation();

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSE_FORM_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const res = await GetQuestionByCourse(data['id'], GetItem(JWT, 'local'));
                if (res.status) {
                    questionDispatch({
                        'type': QuestionEvent.INIT_QUESTION,
                        'payload': res.data.question
                    })
                    setCount(res.data.question.length);
                }
                else ToastError(t('fail'));
            }
        })();
    }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleAddQuestion = () => {
        questionDispatch({ 'type': QuestionEvent.ADD_QUESTION })
    }

    const handleExportExcel = async () => {
        var workbook = new ExcelJS.Workbook();
        var worksheet = workbook.addWorksheet();
        worksheet.columns = [
            { header: t('question'), key: "question", width: 40 },
            { header: t('answer'), key: "answer", width: 30 },
            { header: t('score'), key: "score", width: 10 }
        ];
        let count = 2;
        question.forEach(element => {
            element.answers.forEach(answer => {
                worksheet.addRow({ answer: answer['title'], score: answer['score'] });
            })
            const length = element.answers.length;
            worksheet.mergeCells(`A${count}:A${count + length - 1}`);
            worksheet.getCell(`A${count}`).value = element.title;
            count += length;
        });
        const buffer = await workbook.xlsx.writeBuffer();
        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'question.xlsx');
    }

    const onSubmit = async () => {
        setLoading(true);
        const res = await UpdateQuestionByCourse(data['id'], question, GetItem(JWT, 'local'));
        if (res.status) ToastSuccess(t('success'));
        else ToastError(t('fail'));
        setLoading(false);
    }

    const submitAction = (
        <>
            <button className="p-2 border-2 text-white rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 focus:outline-none"
                type="submit" onClick={() => onSubmit()}>
                {loading ? t("loading") : t('edit')}
            </button>
        </>
    )

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            action={submitAction}
            state={[open, setOpen]}
            title={`${formatMessage('course')}: ${data ? data.name : null}`}
            style={{ width: '80%', height: '95%' }}
        >
            <div>
                <div className="flex">
                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                        icon={AiOutlineAppstoreAdd}
                        onClick={() => handleAddQuestion()}
                    />
                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                        icon={FaFileExport}
                        onClick={() => handleExportExcel()}
                    />
                </div>
            </div>
            {question?.map((element, index) => (
                <>
                    {element['status'] !== DELETE_QUESTION &&
                        <QuestionElement
                            isFirst={index === 0}
                            isLast={index === count - 1}
                            data={element} index={index}
                        />}
                </>
            ))}
        </BaseModal>
    )
}

export default memo(CourseFormModal);
