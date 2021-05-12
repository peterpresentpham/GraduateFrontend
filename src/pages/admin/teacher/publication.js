import React, { memo, useEffect, useState } from "react";
import * as styles from './publication.module.css';
import Layout from "../../../components/shared/layout/Layout";
import TeacherLeftSidebar from '../../../components/sidebar/admin/TeacherLeftSidebar';
import TopSidebar from '../../../components/sidebar/admin/TopSidebar';
import {
    AdminProcessNotification, GetAllNewNotification, GetDetailNotification
} from "../../../api/notifications";
import { GetItem } from "../../../Storages/ClientStorage";
import {
    EDIT_PUBLICATION, FAIL_NOTIFICATION, JWT,
    NEW_PUBLICATION, SUCCESS_NOTIFICATION
} from "../../../constants/Common";
import { ToastError, ToastSuccess } from "../../../components/shared/CustomToast";
import ArrayStore from "devextreme/data/array_store";
import { List } from "devextreme-react";
import DetailPublicationDisplay from "../../../components/user/publications/DetailPublicationDisplay";
import { formatMessage } from "devextreme/localization";
import EditPublicationDisplay from "../../../components/user/publications/EditPublicationDisplay";

const publication = () => {
    const [notifications, setNotification] = useState();
    const [datasource, setDatasource] = useState();
    const [currentNotification, setCurrentNotification] = useState();
    const [selectedItemKeys, setSelectedItemKeys] = useState([]);
    const [detail, setDetail] = useState(null);

    useEffect(() => {
        (async () => {
            const res = await GetAllNewNotification(GetItem(JWT, 'local'));
            if (res.status) {
                setNotification(res.data);
                setDatasource({
                    store: new ArrayStore({
                        data: res.data,
                        key: 'id'
                    }),
                    group: 'username',
                    searchExpr: ['username', 'status', 'type']
                })
                if (res.data.length > 0) {
                    setCurrentNotification(res.data[0]);
                    setSelectedItemKeys([res.data[0]['id']]);
                }
            }
            else ToastError('wrong');
        })();
    }, []);

    useEffect(() => {
        setDatasource({
            store: new ArrayStore({
                data: notifications,
                key: 'id'
            }),
            group: 'username',
            searchExpr: ['username', 'status', 'type']
        })
    }, [notifications])

    const handleListSelectionChange = (e) => {
        const current = e.addedItems[0];
        setCurrentNotification(current);
        setSelectedItemKeys([current.id]);
    }

    const renderListItem = (item) => {
        return (
            <div className="grid grid-cols-6 gap-2">
                <div className="col-span-1">
                    <img src={item.avatar_url} />
                </div>
                <div className="col-span-5 flex flex-col px-5">
                    <div className="text-center">{item.username}</div>
                    <div className="flex relative px-5">
                        <div className="text-left">123</div>
                        <div className="absolute right-0">{item.create_at}</div>
                    </div>
                </div>
            </div>
        )
    }

    const renderListGroup = (group) => {
        return <div>{group.key}</div>;
    }

    const detailDisplay = async (id) => {
        const res = await GetDetailNotification(id, GetItem(JWT, 'local'));
        if (res.status) setDetail(res.data);
        else ToastError(res.data);
    }

    const handleAccuracy = async (id, status) => {
        const res = await AdminProcessNotification(id, status, GetItem(JWT, 'local'));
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
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="col-span-1 my-5 ml-1 bg-gray-100 h-5/6 overflow-auto">
                    <List
                        className="p-2"
                        selectionMode="single"
                        dataSource={datasource}
                        grouped={true}
                        searchEnabled={true}
                        selectedItemKeys={selectedItemKeys}
                        onSelectionChanged={handleListSelectionChange}
                        itemRender={renderListItem}
                        groupRender={renderListGroup}
                        elementAttr={{ class: 'list' }}
                    />
                </div>
                {currentNotification &&
                    <div className="h-5/6 overflow-auto grid grid-rows-6 gap-2 col-span-4 my-5 mr-1 border-2 bg-gray-100 border-gray-100 rounded-md">
                        <div className="row-span-1 p-3 border-b-2 border-gray-900">
                            <div>{currentNotification?.username}</div>
                            <div>{currentNotification?.create_at}</div>
                            <div className="px-5 py-2 bg-green-300 font-bold cursor-pointer inline-block rounded-md"
                                onClick={() => detailDisplay(currentNotification?.id)}>
                                {formatMessage('detail')}
                            </div>
                            <button onClick={() => handleAccuracy(currentNotification?.id, SUCCESS_NOTIFICATION)}
                                className={styles.greenButton}>
                                {formatMessage('accuracy')}
                            </button>
                            <button onClick={() => handleAccuracy(currentNotification?.id, FAIL_NOTIFICATION)}
                                className={styles.redButton}>
                                {formatMessage('inaccuracy')}
                            </button>
                        </div>
                        {detail &&
                            <div className="row-span-5">
                                {currentNotification.type == NEW_PUBLICATION && <DetailPublicationDisplay data={detail} />}
                                {currentNotification.type == EDIT_PUBLICATION &&
                                    <EditPublicationDisplay
                                        originData={detail['origin']}
                                        editData={detail['edit']}
                                    />}
                            </div>}
                    </div>}
            </div>
        </Layout>
    )
}

export default memo(publication);
