import { JWT } from "../../../constants/Common";
import Button from 'devextreme-react/button';
import { useTranslation } from "react-i18next";
import React, { memo, useEffect, useRef, useState } from "react"
import { GetItem } from "../../../Storages/ClientStorage";
import { GetPublicationByAdmin } from "../../../api/publication";
import { PublicationEvent } from "../../../constants/ContextEvent";
import Layout from "../../../components/shared/layout/Layout";
import Bullet, { Font, Margin, Size, Tooltip } from 'devextreme-react/bullet';
import TeacherLeftSidebar from "../../../components/sidebar/admin/TeacherLeftSidebar";
import TopSidebar from "../../../components/sidebar/admin/TopSidebar";
import { usePublicationDispatch, usePublicationSelector } from "../../../contexts/PublicationContext";
import DataGrid, {
    Column, Grouping, GroupItem, GroupPanel, Pager, Export,
    Paging, SearchPanel, Summary
} from 'devextreme-react/data-grid';
import { exportPDF, exportExcel } from '../../../utils';

const pageSizes = [10, 20, 50, 100];

const publicationList = () => {
    const { t } = useTranslation();
    const publicationDispatch = usePublicationDispatch();
    const publicationState = usePublicationSelector();
    const [collapsed, setCollapsed] = useState(false);
    const dataGridRef = useRef(null);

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
        return <a href={dataCell.value} target="_blank">{t('shared.link')}</a>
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
                    <Button
                        id='exportButton'
                        icon='exportpdf'
                        text='Export to PDF'
                        onClick={() => exportPDF(dataGridRef.current.instance, 'publication')}
                    />
                    <DataGrid
                        ref={dataGridRef}
                        dataSource={publicationState}
                        allowColumnReordering={true}
                        allowColumnResizing={true}
                        showBorders={true}
                        onContentReady={onContentReady}
                        onExporting={exportExcel}
                    >
                        <GroupPanel visible={true} />
                        <SearchPanel visible={true} />
                        <Grouping autoExpandAll={true} />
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
                        <Summary>
                            <GroupItem
                                column="knc"
                                summaryType="sum"
                                // valueFormat="currency"
                                displayFormat={`${t('shared.total')}: {0}`}
                                showInGroupFooter={true}
                            />
                        </Summary>
                        <Pager allowedPageSizes={pageSizes} showPageSizeSelector={true} />
                        <Paging defaultPageSize={10} />
                        <Export enabled={true} allowExportSelectedData={true} />
                    </DataGrid>
                </div>
            </div>
        </Layout>
    )
}

export default memo(publicationList);
