import React, { createContext, memo, useContext, useCallback, useReducer } from "react"
import { AccuracyEvent } from '../constants/ContextEvent';
import { get, isUndefined, isArray, clone, findIndex, setWith } from "lodash"

const AccuracyContext = createContext({});

const AccuracyProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            let items;
            let index;
            switch (type) {
                case AccuracyEvent.INIT_ACCURACY:
                    newState = payload
                    return newState;
                case AccuracyEvent.ON_EDIT_ACCURACY:
                    index = findIndex(state, ['id', payload.id]);
                    newState = setWith(clone(state), `[${index}]`, payload, clone);
                    return newState;
                default:
                    throw new Error()
            }
        }
    )

    const [accuracyState, accuracyDispatch] = useReducer(memoizedReducer)

    return (
        <AccuracyContext.Provider value={{ accuracyState, accuracyDispatch }}>
            {children}
        </AccuracyContext.Provider>
    )
}

const useAccuracySelector = (path, fallback) => {
    const { accuracyState } = useContext(AccuracyContext)
    let value = get(accuracyState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? accuracyState : fallback
    }
    return value
}

const useAccuracyDispatch = () => {
    const { accuracyDispatch } = useContext(AccuracyContext)
    return accuracyDispatch
}

export default AccuracyContext;

const memoizedProvider = memo(AccuracyProvider)

export {
    memoizedProvider as AccuracyProvider,
    useAccuracySelector,
    useAccuracyDispatch
}
