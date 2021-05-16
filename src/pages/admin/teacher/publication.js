import React, { memo, useEffect, useState } from "react";
import Layout from "../../../components/shared/layout/Layout";
import TeacherLeftSidebar from '../../../components/sidebar/admin/TeacherLeftSidebar';
import TopSidebar from '../../../components/sidebar/admin/TopSidebar';
import { GetAllNewNotification } from "../../../api/notifications";
import { GetItem } from "../../../Storages/ClientStorage";
import { JWT } from "../../../constants/Common";
import { ToastError } from "../../../components/shared/CustomToast";
import ArrayStore from "devextreme/data/array_store";
import { List } from "devextreme-react";
import PublicationNotification from "../../../components/user/PublicationNotification";

const Publication = () => {
    const [notifications, setNotification] = useState();
    const [datasource, setDatasource] = useState();
    const [currentNotification, setCurrentNotification] = useState();
    const [selectedItemKeys, setSelectedItemKeys] = useState([]);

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
                    <PublicationNotification
                        detailData={currentNotification}
                        isAdmin={true}
                        state={[notifications, setNotification]}
                    />}
            </div>
        </Layout>
    )
}

export default memo(Publication);
