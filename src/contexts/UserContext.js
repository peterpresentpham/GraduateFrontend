import React, { createContext, memo, useContext, useCallback, useReducer } from "react"
import { ADMIN, JWT, STUDENT, TEACHER, USER } from "../constants/Common";
import { UserEvent } from "../constants/ContextEvent";
import { SetItem } from "../Storages/ClientStorage";
import { get, isUndefined, isArray, clone, findIndex, setWith } from "lodash"
import { initAdminState, initStudentState, initTeacherState } from "../utils"

const UserContext = createContext({});

const UserProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            let items;
            let index;
            switch (type) {
                case UserEvent.INIT_USER:
                    const role = payload.role;
                    if (isArray(role)) {
                        if (role.includes(USER) && role.includes(STUDENT)) payload = initStudentState(payload);
                        else if (role.includes(USER) && role.includes(TEACHER)) payload = initTeacherState(payload);
                        else if (role.includes(USER) && role.includes(ADMIN)) payload = initAdminState(payload);
                        else payload.role = STUDENT;
                    }
                    newState = payload
                    return newState;
                case UserEvent.ON_INPUT:
                    newState = setWith(clone(state), payload.path, payload.value, clone);
					return newState
                case UserEvent.ON_CREATE_PUBLICATION:
                    newState = setWith(clone(state), 'publication', [...state.publication, payload], clone);
                    return newState;
                case UserEvent.ON_EDIT_PUBLICATION:
                    index = findIndex(state.publication, ['id', payload.id]);
                    newState = setWith(clone(state), `publication[${index}]`, payload, clone);
                    return newState;
                case UserEvent.ON_DELETE_PUBLICATION:
                    items = clone(get(state, 'publication'));
                    index = findIndex(state.publication, ['id', payload.id]);
                    items.splice(index, 1);
                    newState = setWith(clone(state), 'publication', items, clone);
                    return newState
                case UserEvent.SET_DETAIL:
                    items = clone(get(state, payload.path));
                    items[payload.index].detail = payload.detail;
                    newState = setWith(clone(state), `${payload.path}[${payload.index}]`, items[payload.index], clone);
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
