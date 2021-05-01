import React, { createContext, useCallback, useContext, useReducer, memo } from "react";
import { get, isUndefined, clone, findIndex, setWith } from "lodash";
import { PublicationEvent } from "../constants/ContextEvent";

const PublicationContext = createContext({});

const PublicationProvider = ({ children }) => {

    const memoizedReducer = useCallback(
        (state, { type, payload }) => {
            let newState;
            let items;
            let index;
            switch (type) {
                case PublicationEvent.INIT_PUBLICATION:
                    newState = payload.map((element, index) => {
                        element['detail'] = false
                        return element;
                    })
                    return newState;
                case PublicationEvent.SET_DETAIL:
                    newState = clone(state);
                    newState[payload.index]['detail'] = payload.detail;
                    return newState;
                case PublicationEvent.ON_CREATE_PUBLICATION:
                    newState = clone(state);
                    newState['detail'] = false;
                    newState = [...state, payload]
                    return newState;
                case PublicationEvent.ON_EDIT_PUBLICATION:
                    index = findIndex(state, ['id', payload.id]);
                    newState = setWith(clone(state), `[${index}]`, payload, clone);
                    return newState;
                case PublicationEvent.ON_DELETE_PUBLICATION:
                    newState = clone(state);
                    index = findIndex(state, ['id', payload.id]);
                    newState.splice(index, 1);
                    return newState
                default:
                    throw new Error();
            }
        }
    )

    const [publicationState, publicationDispatch] = useReducer(memoizedReducer)

    return (
        <PublicationContext.Provider value={{ publicationState, publicationDispatch }}>
            {children}
        </PublicationContext.Provider>
    )
}

const usePublicationSelector = (path, fallback) => {
    const { publicationState } = useContext(PublicationContext)
    let value = get(publicationState, path)
    if (isUndefined(value)) {
        value = isUndefined(fallback) ? publicationState : fallback
    }
    return value
}

const usePublicationDispatch = () => {
    const { publicationDispatch } = useContext(PublicationContext)
    return publicationDispatch
}

export default PublicationContext;

const memoizedProvider = memo(PublicationProvider)

export {
    memoizedProvider as PublicationProvider,
    usePublicationSelector,
    usePublicationDispatch
}
