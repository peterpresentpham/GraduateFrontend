import { formatMessage } from "devextreme/localization";
import React, { memo, useEffect, useState } from "react"
import { AdminProcessNotification, GetDetailNotification, ProcessNotification } from "../../api/notifications";
import {
    EDIT_PUBLICATION, EXIST_PUBLICATION,
    FAIL_NOTIFICATION, JWT, NEW_PUBLICATION, SUCCESS_NOTIFICATION
} from "../../constants/Common";
import { GetItem } from "../../Storages/ClientStorage";
import { ToastError, ToastSuccess } from "../shared/CustomToast";
import DetailPublicationDisplay from "./publications/DetailPublicationDisplay";
import EditPublicationDisplay from "./publications/EditPublicationDisplay";
import cx from 'classnames';
import * as styles from './user.module.css'

const PublicationNotification = ({ detailData, state, isAdmin = false }) => {
    const [detail, setDetail] = useState(null);
    const [data, setData] = useState(null);
    const [notifications, setNotification] = state;

    useEffect(() => {
        setData(detailData);
    }, [detailData])

    const detailDisplay = async (id) => {
        const res = await GetDetailNotification(id, GetItem(JWT, 'local'));
        if (res.status) setDetail(res.data);
        else ToastError(res.data);
    }

    const handleAccuracy = async (id, status) => {
        let res;
        if (!isAdmin) res = await ProcessNotification(id, status, GetItem(JWT, 'local'));
        else res = await AdminProcessNotification(id, status, GetItem(JWT, 'local'));
        if (res.status) {
            let temp = [];
            notifications.forEach(element => {
                if (element.id === id) element.status = status;
                temp.push(element);
            });
            setNotification(temp);
            ToastSuccess("Gửi xác thực thành công");
        }
    }

    return (
        <div className="h-5/6 overflow-auto grid grid-rows-6 gap-2 col-span-4 my-5 mr-1 border-2 bg-gray-100 border-gray-100 rounded-md">
            <div className="row-span-1 p-3 border-b-2 border-gray-900 table relative">
                <div className="flex">
                    <div className="font-bold text-red-600 mr-5">{data?.username}</div>
                    <div>
                        {data?.type === NEW_PUBLICATION && formatMessage('newPublicationNotification')}
                        {data?.type === EXIST_PUBLICATION && formatMessage('existPublicationNotification')}
                        {data?.type === EDIT_PUBLICATION && formatMessage('editPublicationNotification')}
                    </div>
                    <div className="absolute right-0 pr-3">{data?.create_at}</div>
                </div>
                <button className={cx(styles.button, styles.greenBgButton, 'mt-5')}
                    onClick={() => detailDisplay(data?.id)}>
                    {formatMessage('detail')}
                </button>
                <button onClick={() => handleAccuracy(data?.id, SUCCESS_NOTIFICATION)}
                    className={cx(styles.greenButton, styles.button, 'mt-5')}>
                    {formatMessage('accuracy')}
                </button>
                <button onClick={() => handleAccuracy(data?.id, FAIL_NOTIFICATION)}
                    className={cx(styles.redButton, styles.button, 'mt-5')}>
                    {formatMessage('inaccuracy')}
                </button>
            </div>
            {detail &&
                <div className="row-span-5 mt-5">
                    {data.type === NEW_PUBLICATION && <DetailPublicationDisplay data={detail} />}
                    {data.type === EDIT_PUBLICATION &&
                        <EditPublicationDisplay
                            originData={detail['origin']}
                            editData={detail['edit']}
                        />}
                </div>}
        </div>
    )
}

export default memo(PublicationNotification);
