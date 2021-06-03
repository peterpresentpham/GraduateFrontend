import React, { createContext, memo, useContext, useCallback, useReducer } from "react"
import { get, isUndefined, isArray, clone, setWith } from "lodash"

const QuestionContext = createContext({});

const QuestionProvider = ({ children }) => {
    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            switch (type) {
                
                default:
                    throw new Error()
            }
        }
    )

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
    const { userDispatch } = useContext(QuestionContext)
    return userDispatch
}

export default QuestionContext;

const memoizedProvider = memo(QuestionProvider)

export {
    memoizedProvider as QuestionProvider,
    useQuestionSelector,
    useQuestionDispatch
}
