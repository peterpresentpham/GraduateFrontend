import React, { createContext, memo, useContext, useCallback, useReducer, useState } from "react"
import { JWT } from "../constants/Common";
import { UserEvent } from "../constants/ContextEvent";
import { GetItem, SetItem } from "../Storages/ClientStorage";
import { get, isUndefined } from "lodash"

const defaultUser = {
    'role': '',
    'user': '',
    'token': GetItem(JWT, 'local')
}

const UserContext = createContext(defaultUser);

const UserProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            switch (type) {
                case UserEvent.INIT_USER:
                    newState = payload;
                    SetItem(JWT, payload.token, 'local');
                    return newState;
                case UserEvent.RE_AUTH:
                    state.user = payload;
                    return state;
                case UserEvent.INIT_ROLE:
                    newState = {
                        'role': payload
                    }
                    return newState;
                case UserEvent.LOGOUT:
                    SetItem(JWT, '', 'local');
                    return {
                        'role': '',
                        'user': '',
                        'token': ''
                    }
                default:
                    throw new Error()
            }
        }
    )

    const [userState, userDispatch] = useReducer(memoizedReducer)

    return (
        <UserContext.Provider value={{ userState, userDispatch }}>
            {children}
        </UserContext.Provider>
    )
}

const useUserSelector = (path, fallback) => {
    const { userState } = useContext(UserContext)
    let value = get(userState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? userState : fallback
    }
    return value
}

const useUserDispatch = () => {
    const { userDispatch } = useContext(UserContext)
    return userDispatch
}

export default UserContext;

const memoizedProvider = memo(UserProvider)

export {
    memoizedProvider as UserProvider,
    useUserSelector,
    useUserDispatch
}
