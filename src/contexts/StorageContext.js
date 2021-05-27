import firebase from 'gatsby-plugin-firebase';
import React, { createContext, memo, useRef } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { ToastError, ToastUpdate } from '../components/shared/CustomToast';
import { isFileImage } from '../utils';
import { useUserDispatch } from './UserContext';
import { UserEvent } from '../constants/ContextEvent';

const defaultState = {
    uploadPhotograph: async () => { },
};

const StorageContext = createContext(defaultState);

const StorageProvider = ({ children }) => {
    const toastId = useRef(null);
    const { t } = useTranslation();
    const userDispatch = useUserDispatch();

    const uploadPhotograph = async (file) => {
        if (!file) return null;

        if (!isFileImage(file)) {
            ToastError(t('notFilePhoto'));
            return null;
        }

        if (file.size > 597152) {
            ToastError(t('overSizeFilePhoto'));
            return null;
        }

        const uploadTask = firebase.storage().ref(`/users/${new Date().getTime()}`).put(file);

        let progress = 0;
        toastId.current = toast(t('firingUp'), {
            progress,
        });

        uploadTask.on('state_changed', (snapshot) => {
            progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            ToastUpdate(t('uploading'), toastId.current);
        },
            (error) => ToastError(error),
            async () => {
                const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
                userDispatch({
                    'type': UserEvent.ON_INPUT,
                    'payload': { path: 'avatar_url', value: downloadURL }
                })
                ToastUpdate(t('uploadImageSuccess'), toastId.current);
            },
        );
    };

    return (
        <StorageContext.Provider
            value={{
                uploadPhotograph,
            }}
        >
            {children}
        </StorageContext.Provider>
    );
};

export default StorageContext;

const memoizedProvider = memo(StorageProvider);

export { memoizedProvider as StorageProvider };
