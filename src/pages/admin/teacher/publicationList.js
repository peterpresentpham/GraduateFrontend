import { JWT } from "../../../constants/Common";
import Button from 'devextreme-react/button';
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
import { exportExcel } from '../../../utils';
import { formatMessage } from "devextreme/localization";

const pageSizes = [10, 20, 50, 100];

const publicationList = () => {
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
        return <a href={dataCell.value} target="_blank">Link</a>
    }

    const authorDisplay = (dataCell) => {
        if (dataCell.value == true) return formatMessage('true');
        else return formatMessage('false');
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
                            'text': `${formatMessage('knc')}: ${parseInt(data.value) / 1000}`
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
                        // onClick={() => exportPDF(dataGridRef.current.instance, 'publication')}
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

                        <Column dataField="teacher" caption={formatMessage('teacher')} groupIndex={0} />
                        <Column dataField="title" caption={formatMessage('title')} dataType="string" />
                        <Column dataField="mainAuthor" caption={formatMessage('mainAuthor')} dataType="string" />
                        <Column dataField="authors" caption={formatMessage('authors')} dataType="string" />
                        <Column dataField="conference" caption={formatMessage('conference')} dataType="string" />
                        <Column dataField="issuedDate" caption={formatMessage('issuedDate')} dataType="date" />
                        <Column
                            dataField="url"
                            caption="Link"
                            dataType="string"
                            cellRender={urlDisplay}
                        />
                        <Column dataField="numberOfPage" caption={formatMessage('numberOfPage')} dataType="string" />
                        <Column dataField="benefit" caption={formatMessage('benefit')} dataType="string" />
                        <Column
                            dataField="first_author"
                            caption={formatMessage('firstAuthor')}
                            dataType="boolean"
                            cellRender={authorDisplay}
                        />
                        <Column
                            dataField="corresponding_author"
                            caption={formatMessage('correspondingAuthor')}
                            dataType="string"
                            cellRender={authorDisplay}
                        />
                        <Column dataField="typePublish" caption={formatMessage('typePublish')} dataType="string" />
                        <Column dataField="weight" caption={formatMessage('weight')} dataType="number" />
                        <Column dataField="ability" caption={formatMessage('ability')} dataType="number" />
                        <Column
                            dataField="knc"
                            caption={formatMessage('knc')}
                            dataType="number"
                            cellRender={kncDisplay}
                        />
                        <Summary>
                            <GroupItem
                                column="knc"
                                summaryType="sum"
                                displayFormat={`${formatMessage('total')}: {0}`}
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
