import React, { createContext, memo, useContext, useCallback, useReducer } from "react"
import { ADMIN, JWT, STUDENT, TEACHER, USER } from "../constants/Common";
import { UserEvent } from "../constants/ContextEvent";
import { SetItem } from "../Storages/ClientStorage";
import { get, isUndefined, isArray } from "lodash"

const defaultUser = {
    'user': '',
    'token': ''
}

const UserContext = createContext(defaultUser);

const UserProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            switch (type) {
                case UserEvent.INIT_USER:
                    const role = payload.user.role;
                    if (isArray(role)) {
                        if (role.includes(USER) && role.includes(STUDENT)) payload.user.role = STUDENT;
                        else if (role.includes(USER) && role.includes(TEACHER)) payload.user.role = TEACHER;
                        else if (role.includes(USER) && role.includes(ADMIN)) payload.user.role = ADMIN;
                        else payload.user.role = STUDENT;
                    }
                    newState = {
                        'user': payload.user,
                        'token': payload.token
                    }
                    SetItem(JWT, payload.token, 'local');
                    return newState;
                case UserEvent.RE_AUTH:
                    state.user = payload;
                    return state;
                case UserEvent.INIT_ROLE:
                    newState = {
                        'user': {
                            'role': payload
                        }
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
