import React, { createContext, memo, useContext, useCallback, useReducer } from "react"
import { get, isUndefined, clone } from "lodash"
import { QuestionEvent } from "../constants/ContextEvent";
import arrayMove from "array-move"
import { useTranslation } from "react-i18next";
import { DELETE_ANSWER, DELETE_QUESTION, NEW_ANSWER, NEW_QUESTION, UPDATE_ANSWER, UPDATE_QUESION } from "../constants/Common";

const QuestionContext = createContext({});

const QuestionProvider = ({ children }) => {
    const { t } = useTranslation();

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            let index;
            let items;
            let answerIndex;
            switch (type) {
                case QuestionEvent.INIT_QUESTION:
                    newState = payload;
                    return newState;
                case QuestionEvent.ADD_QUESTION:
                    newState = clone(state);
                    newState.push({
                        'title': t('question'),
                        'status': NEW_QUESTION,
                        'answers': [{
                            'title': t('answer'),
                            'score': 0.0
                        }]
                    })
                    return newState;
                case QuestionEvent.ADD_ANSWER:
                    index = payload.questionIndex;
                    newState = clone(state);
                    newState[index]['answers'].push({
                        'status': NEW_ANSWER,
                        'title': t('answer'),
                        'score': 0.0
                    })
                    return newState;
                case QuestionEvent.CHANGE_QUESTION_TITLE:
                    newState = clone(state);
                    newState[payload.index]['title'] = payload.value;
                    newState[payload.index]['status'] = UPDATE_QUESION;
                    return newState;
                case QuestionEvent.CHANGE_ANSWER_TITLE:
                    index = payload.questionIndex;
                    answerIndex = payload.answerIndex;
                    newState = clone(state);
                    newState[index]['answers'][answerIndex]['title'] = payload['value'];
                    newState[index]['answers'][answerIndex]['status'] = UPDATE_ANSWER;
                    return newState;
                case QuestionEvent.CHANGE_ANSWER_SCORE:
                    index = payload.questionIndex;
                    answerIndex = payload.answerIndex;
                    newState = clone(state);
                    newState[index]['answers'][answerIndex]['score'] = payload['value']
                    newState[index]['answers'][answerIndex]['status'] = UPDATE_ANSWER;
                    return newState;
                case QuestionEvent.ON_MOVE_QUESTION_UP:
                    index = payload.index;
                    newState = arrayMove(state, index, index - 1);
                    return newState;
                case QuestionEvent.ON_MOVE_QUESTION_DOWN:
                    index = payload.index;
                    newState = arrayMove(state, index, index + 1);
                    return newState;
                case QuestionEvent.ON_MOVE_ANSWER_UP:
                    index = payload.questionIndex;
                    answerIndex = payload.answerIndex;
                    items = arrayMove(state[index]['answers'], answerIndex, answerIndex - 1);
                    newState = clone(state);
                    newState[index]['answers'] = items;
                    newState[index]['status'] = UPDATE_QUESION;
                    return newState;
                case QuestionEvent.ON_MOVE_ANSWER_DOWN:
                    index = payload.questionIndex;
                    answerIndex = payload.answerIndex;
                    items = arrayMove(state[index]['answers'], answerIndex, answerIndex + 1);
                    newState = clone(state);
                    newState[index]['answers'] = items;
                    newState[index]['status'] = UPDATE_QUESION;
                    return newState;
                case QuestionEvent.DELETE_QUESTION:
                    index = payload.questionIndex;
                    newState = clone(state);
                    newState[index]['status'] = DELETE_QUESTION;
                    return newState;
                case QuestionEvent.DELETE_ANSWER:
                    index = payload.questionIndex;
                    answerIndex = payload.answerIndex;
                    newState = clone(state);
                    newState[index]['answers'][answerIndex]['status'] = DELETE_ANSWER;
                    return newState;
                default:
                    throw new Error()
            }
        }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const [questionState, questionDispatch] = useReducer(memoizedReducer)

    return (
        <QuestionContext.Provider value={{ questionState, questionDispatch }}>
            {children}
        </QuestionContext.Provider>
    )
}

const useQuestionSelector = (path, fallback) => {
    const { questionState } = useContext(QuestionContext)
    let value = get(questionState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? questionState : fallback
    }
    return value
}

const useQuestionDispatch = () => {
    const { questionDispatch } = useContext(QuestionContext);
    return questionDispatch;
}

export default QuestionContext;

const memoizedProvider = memo(QuestionProvider)

export {
    memoizedProvider as QuestionProvider,
    useQuestionSelector,
    useQuestionDispatch
}
