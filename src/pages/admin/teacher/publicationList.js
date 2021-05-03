import React, { memo, useEffect, useState } from "react"
import { GetPublicationByAdmin } from "../../../api/publication";
import Layout from "../../../components/shared/layout/Layout";
import TeacherLeftSidebar from "../../../components/sidebar/admin/TeacherLeftSidebar";
import TopSidebar from "../../../components/sidebar/admin/TopSidebar";
import { JWT } from "../../../constants/Common";
import { PublicationEvent } from "../../../constants/ContextEvent";
import { usePublicationDispatch, usePublicationSelector } from "../../../contexts/PublicationContext";
import { GetItem } from "../../../Storages/ClientStorage";
import DataGrid, { Column, Grouping, GroupPanel, Pager, Paging, SearchPanel } from 'devextreme-react/data-grid';
import Bullet, { Font, Margin, Size, Tooltip } from 'devextreme-react/bullet';
import { useTranslation } from "react-i18next";
import { CSVLink, CSVDownload } from "react-csv";

const pageSizes = [10, 20, 50, 100];

const publicationList = () => {
    const { t } = useTranslation();
    const publicationDispatch = usePublicationDispatch();
    const publicationState = usePublicationSelector();
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const publication = await GetPublicationByAdmin(jwt);
                if (publication.status) {
                    publicationDispatch({
                        'type': PublicationEvent.INIT_ADMIN_PUBLICATION,
                        'payload': publication.data
                    })
                }
            }
        })();
    }, []);

    const onContentReady = (e) => {
        if (collapsed) {
            e.component.expandRow(['EnviroCare']);
            setCollapsed(true);
        }
    }

    const urlDisplay = (dataCell) => {
        return <a href={dataCell}>{t('shared.link')}</a>
    }

    const authorDisplay = (dataCell) => {
        if (dataCell.value == true) return t('shared.true');
        else return t('shared.false');
    }

    const kncDisplay = (dataCell) => {
        return (
            <Bullet
                showTarget={false}
                showZeroLevel={true}
                value={dataCell.value * 1000}
                startScaleValue={0}
                endScaleValue={3000}
            >
                <Size width={150} height={35} />
                <Margin top={5} bottom={0} left={5} />
                <Tooltip
                    enabled={true}
                    paddingTopBottom={2}
                    zIndex={5}
                    customizeTooltip={(data) => {
                        console.log(data);
                        return {
                            'text': `${t('form.knc')}: ${parseInt(data.value) / 1000}`
                        }
                    }}
                >
                    <Font size={18} />
                </Tooltip>
            </Bullet>
        )
    }

    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                    {publicationState && <CSVLink data={publicationState}>Download me</CSVLink>}
                    <DataGrid
                        dataSource={publicationState}
                        allowColumnReordering={true}
                        showBorders={true}
                        onContentReady={onContentReady}
                    >
                        <GroupPanel visible={true} />
                        <SearchPanel visible={true} />
                        <Grouping autoExpandAll={false} />
                        <Paging defaultPageSize={10} />

                        <Column dataField="teacher" caption={t('shared.teacher')} groupIndex={0} />
                        <Column dataField="title" caption={t('form.title')} dataType="string" />
                        <Column dataField="mainAuthor" caption={t('form.mainAuthor')} dataType="string" />
                        <Column dataField="authors" caption={t('form.authors')} dataType="string" />
                        <Column dataField="conference" caption={t('form.conference')} dataType="string" />
                        <Column dataField="issuedDate" caption={t('form.issuedDate')} dataType="date" />
                        <Column
                            dataField="url"
                            caption={t('form.url')}
                            dataType="string"
                            cellRender={urlDisplay}
                        />
                        <Column dataField="numberOfPage" caption={t('form.numberOfPage')} dataType="string" />
                        <Column dataField="benefit" caption={t('form.benefit')} dataType="string" />
                        <Column
                            dataField="first_author"
                            caption={t('form.firstAuthor')}
                            dataType="boolean"
                            cellRender={authorDisplay}
                        />
                        <Column
                            dataField="corresponding_author"
                            caption={t('form.correspondingAuthor')}
                            dataType="string"
                            cellRender={authorDisplay}
                        />
                        <Column dataField="typePublish" caption={t('form.typePublish')} dataType="string" />
                        <Column dataField="weight" caption={t('form.weight')} dataType="number" />
                        <Column dataField="ability" caption={t('form.ability')} dataType="number" />
                        <Column
                            dataField="knc"
                            caption={t('form.knc')}
                            dataType="number"
                            cellRender={kncDisplay}
                        />

                        <Pager allowedPageSizes={pageSizes} showPageSizeSelector={true} />
                        <Paging defaultPageSize={10} />
                    </DataGrid>
                </div>
            </div>
        </Layout>
    )
}

export default memo(publicationList);
