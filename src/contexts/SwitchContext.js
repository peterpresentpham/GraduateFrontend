import React, { createContext, useCallback, useContext, useReducer, memo } from "react";
import { get, isUndefined } from "lodash";
import { SwitchEvent } from "../constants/ContextEvent";

const SwitchContext = createContext({'current': ''});

const SwitchProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            switch (type) {
                case SwitchEvent.INIT_PAGE:
                    newState = payload;
                    return newState;
                case SwitchEvent.CHANGE_PAGE:
                    newState = payload;
                    return newState;
                default:
                    throw new Error();
            }
        }
    )

    const [switchState, switchDispatch] = useReducer(memoizedReducer)

    return (
        <SwitchContext.Provider value={{ switchState, switchDispatch }}>
            {children}
        </SwitchContext.Provider>
    )
}

const useSwitchSelector = (path, fallback) => {
    const { switchState } = useContext(SwitchContext)
    let value = get(switchState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? switchState : fallback
    }
    return value
}

const useSwitchDispatch = () => {
    const { switchDispatch } = useContext(SwitchContext)
    return switchDispatch
}

export default SwitchContext;

const memoizedProvider = memo(SwitchProvider)

export {
    memoizedProvider as SwitchProvider,
    useSwitchSelector,
    useSwitchDispatch
}
