import React, { createContext, useCallback, useContext, useReducer, memo } from "react";
import { get, isUndefined } from "lodash";
import { ClassEvent } from "../constants/ContextEvent";

const ClassContext = createContext({ 'current': '' });

const ClassProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            switch (type) {
                case ClassEvent.INIT_CLASS:
                    newState = payload.map((element, index) => {
                        element['detail'] = false
                        return element;
                    })
                    return newState;
                case ClassEvent.SET_DETAIL:
                    console.log(payload);
                    console.log('1111111');
                    newState = state;
                    newState[payload.index]['detail'] = payload.detail;
                    return newState;
                default:
                    throw new Error();
            }
        }
    )

    const [classState, classDispatch] = useReducer(memoizedReducer)

    return (
        <ClassContext.Provider value={{ classState, classDispatch }}>
            {children}
        </ClassContext.Provider>
    )
}

const useClassSelector = (path, fallback) => {
    const { classState } = useContext(ClassContext)
    let value = get(classState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? classState : fallback
    }
    return value
}

const useClassDispatch = () => {
    const { classDispatch } = useContext(ClassContext)
    return classDispatch
}

export default ClassContext;

const memoizedProvider = memo(ClassProvider)

export {
    memoizedProvider as ClassProvider,
    useClassSelector,
    useClassDispatch
}
