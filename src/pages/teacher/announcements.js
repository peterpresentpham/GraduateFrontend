import { List } from "devextreme-react";
import ArrayStore from 'devextreme/data/array_store';
import { GetItem } from "../../Storages/ClientStorage";
import React, { memo, useEffect, useState } from "react"
import { ToastError } from "../../components/shared/CustomToast";
import TeacherLayout from "../../components/shared/layout/TeacherLayout";
import { ANNOUNCEMENT, JWT } from "../../constants/Common";
import { GetAllNotification } from "../../api/notifications";
import PublicationNotification from "../../components/user/PublicationNotification";

const Announcements = () => {
    const [notifications, setNotification] = useState();
    const [datasource, setDatasource] = useState();
    const [currentNotification, setCurrentNotification] = useState();
    const [selectedItemKeys, setSelectedItemKeys] = useState([]);

    useEffect(() => {
        (async () => {
            const res = await GetAllNotification(GetItem(JWT, 'local'));
            if (res.status) {
                setNotification(res.data);
                setDatasource({
                    store: new ArrayStore({
                        data: res.data,
                        key: 'id'
                    }),
                    group: 'status',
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
            group: 'status',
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
                <div className="col-span-1 items-center">
                    <img src={item.avatar_url} />
                </div>
                <div className="col-span-5 flex flex-col px-5">
                    <b className="text-center text-red-600">{item.username}</b>
                </div>
            </div>
        )
    }

    const renderListGroup = (group) => {
        return <div>{group.key}</div>;
    }

    return (
        <TeacherLayout page={ANNOUNCEMENT}>
            <div className="grid grid-cols-6 gap-2">
                <div className="col-span-2 my-5 ml-1 bg-gray-100 h-5/6 overflow-auto">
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
                    <PublicationNotification
                        detailData={currentNotification}
                        state={[notifications, setNotification]}
                    />}
            </div>
        </TeacherLayout>
    )
}

export default memo(Announcements);
