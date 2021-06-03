import { formatMessage } from "devextreme/localization";
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetQuestionByCourse } from "../../api/question";
import { ToastError } from "../../components/shared/CustomToast";
import { JWT } from "../../constants/Common";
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
import { useQuestionDispatch } from "../../contexts/Questioncontext";

const QuestionElement = ({ data, state, isFirst = false, isLast = false }) => {
    const [question, setQuestion] = state;
    const [element, setelement] = useState(null);

    useEffect(() => {
        setelement(data);
    }, [data])

    const onQuestionTitleChange = (questionId, value) => {

    }

    const onAnswerTitleChange = (questionId, answerIndex, value) => {

    }

    const handleQuestionMoveUp = () => {
    };

    const handleQuestionMoveDown = () => {
    };

    const handleQuestionDelete = () => {

    }

    const handleAnswerMoveUp = () => {
    };

    const handleAnswerMoveDown = () => {
    };

    const handleAnswerDelete = () => {

    }

    const handleAnswerAdd = () => {

    }

    return (
        <>
            {element &&
                <div className="p-5 my-3 border-2 border-gray-100 bg-gray-100 block rounded-md">
                    <div className="grid grid-cols-5 gap-4">
                        <Input value={element.title}
                            onChange={(e) => onQuestionTitleChange(element.id, e.target.value)}
                            className="col-span-4"
                        />
                        <div className="flex col-span-1 py-2 mt-1 justify-center border-gray-300 rounded-md border-2">
                            <Button className={styles.buttonFunction}
                                isDisabled={isLast}
                                icon={IoIosArrowDown}
                                onClick={() => handleQuestionMoveDown()}
                            />
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                isDisabled={isFirst}
                                icon={IoIosArrowUp}
                                onClick={() => handleQuestionMoveUp()}
                            />
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                icon={RiDeleteBin5Fill}
                                onClick={() => handleQuestionDelete()}
                            />
                        </div>
                    </div>
                    <div>
                        {element.answers.map((answer, index) => (
                            <div className="relative">
                                <Input value={answer.title}
                                    onChange={(e) => onAnswerTitleChange(element.id, index, e.target.value)}
                                />
                                <div className="flex mr-2 py-3 absolute z-50 right-0 top-0 h-full">
                                    <Button className={styles.buttonFunction}
                                        isDisabled={isLast}
                                        icon={IoIosArrowDown}
                                        onClick={() => handleAnswerMoveDown()}
                                    />
                                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                                        isDisabled={isFirst}
                                        icon={IoIosArrowUp}
                                        onClick={() => handleAnswerMoveUp()}
                                    />
                                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                                        icon={RiDeleteBin5Fill}
                                        onClick={() => handleAnswerDelete()}
                                    />
                                </div>
                            </div>
                        ))}
                        <div>
                            <Button className={cx(styles.buttonFunction, 'ml-3')}
                                icon={AiOutlineAppstoreAdd}
                                onClick={() => handleAnswerAdd()}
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
    const [originQuestion, setOrigin] = useState(null);
    const [question, setQuestion] = useState([]);
    const [count, setCount] = useState(0);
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
                    setOrigin(res.data.question);
                    setQuestion(res.data.question);
                    setCount(res.data.question.length);
                }
                else ToastError(t('fail'));
            }
        })();
    }, [open]);

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${formatMessage('course')}: ${data ? data.name : null}`}
            style={{ width: '80%', height: '95%' }}
        >
            <div>
                <div className="flex">
                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                        icon={AiOutlineAppstoreAdd}
                        onClick={() => handleQuestionMoveUp()}
                    />
                    <Button className={cx(styles.buttonFunction, 'ml-3')}
                        icon={FaFileExport}
                        onClick={() => handleQuestionMoveUp()}
                    />
                </div>
            </div>
            {question.map((element, index) => (
                <QuestionElement
                    isFirst={index == 0}
                    isLast={index == count - 1}
                    data={element}
                    state={[question, setQuestion]}
                />
            ))}
        </BaseModal>
    )
}

export default memo(CourseFormModal);
