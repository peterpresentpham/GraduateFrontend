import { JWT } from "../../../constants/Common";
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
    Paging, SearchPanel, Summary, HeaderFilter
} from 'devextreme-react/data-grid';
import { exportExcel } from '../../../utils';
import { formatMessage } from "devextreme/localization";
import ArrayStore from "devextreme/data/array_store";
import { Chart } from "devextreme-react";
import { Legend, Series, Title } from "devextreme-react/chart";

const pageSizes = [10, 20, 50, 100];
const select = ['title', 'otherAuthors', 'authors', 'conference', 'issuedDate', 'url', 'numberOfPage', 'benefit', 'knc', 'teacher',
    'publication_weight_id', 'status', 'typePublish', 'id', 'main_author', 'first_author', 'corresponding_author', 'weight', 'ability']

const PublicationList = () => {
    const publicationDispatch = usePublicationDispatch();
    const publicationState = usePublicationSelector();
    const [collapsed, setCollapsed] = useState(false);
    const dataGridRef = useRef(null);

    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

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

    const onFocusedRowChanging = (e) => {
        var rowsCount = e.component.getVisibleRows().length,
            pageCount = e.component.pageCount(),
            pageIndex = e.component.pageIndex(),
            key = e.event && e.event.key;

        if (key && e.prevRowIndex === e.newRowIndex) {
            if (e.newRowIndex === rowsCount - 1 && pageIndex < pageCount - 1) {
                e.component.pageIndex(pageIndex + 1).done(function () {
                    e.component.option('focusedRowIndex', 0);
                });
            } else if (e.newRowIndex === 0 && pageIndex > 0) {
                e.component.pageIndex(pageIndex - 1).done(function () {
                    e.component.option('focusedRowIndex', rowsCount - 1);
                });
            }
        }
    }

    const onFocusedRowChanged = (e) => {
        const dataRow = e.row && e.row.data;
        setSelectItem(dataRow);
        setFocusedRowKey(e.component.option('focusedRowKey'))
    }

    const onContentReady = (e) => {
        if (collapsed) {
            e.component.expandRow(['EnviroCare']);
            setCollapsed(true);
        }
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

    const displaySmallChart = (rawInfo) => {
        let data = []
        rawInfo.forEach((element, index) => {
            data.push({
                'title': index + 1,
                'knc': element['knc'] * 100
            })
        })
        return (
            <Chart id="chart" dataSource={data}>
                <Legend visible={false} />
                <Series
                    valueField="knc"
                    argumentField="title"
                    type="bar"
                    color="#ffaa66"
                    barWidth="50"
                />
                <Title text="Biểu đồ khối lượng" />
            </Chart>
        )
    }

    const onExporting = (e) => {
        e.component.beginUpdate();
        e.component.columnOption("authors", "visible", true);
        e.component.columnOption("conference", "visible", true);
        e.component.columnOption("url", "visible", true);
        e.component.columnOption("first_author", "visible", true);
        e.component.columnOption("corresponding_author", "visible", true);
        e.component.columnOption("weight", "visible", true);
        e.component.columnOption("ability", "visible", true);
        exportExcel(e);
    }

    const onExported = (e) => {
        e.component.columnOption("authors", "visible", false);
        e.component.columnOption("conference", "visible", false);
        e.component.columnOption("url", "visible", false);
        e.component.columnOption("first_author", "visible", false);
        e.component.columnOption("corresponding_author", "visible", false);
        e.component.columnOption("weight", "visible", false);
        e.component.columnOption("ability", "visible", false);
        e.component.endUpdate();
    }

    return (
        <Layout isAdmin={true}>
            <TopSidebar />
            <div class="min-h-screen bg-white grid grid-cols-6 gap-4">
                <TeacherLeftSidebar />
                <div className="box col-span-5 grid mr-5 mt-5" style={{ display: 'block' }}>
                    <DataGrid
                        ref={dataGridRef}
                        dataSource={{
                            store: new ArrayStore({
                                data: publicationState,
                                key: ['id', 'teacher']
                            }),
                            select: select
                        }}
                        allowColumnReordering={true}
                        allowColumnResizing={true}
                        showBorders={true}
                        onContentReady={onContentReady}
                        onExporting={onExporting}
                        onExported={onExported}
                        focusedRowEnabled={true}
                        focusedRowKey={focusedRowKey}
                        autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                        onFocusedRowChanging={onFocusedRowChanging}
                        onFocusedRowChanged={onFocusedRowChanged}
                    >
                        <GroupPanel visible={true} />
                        <SearchPanel visible={true} />
                        <Grouping autoExpandAll={true} />
                        <Paging defaultPageSize={10} />
                        <HeaderFilter visible={true} allowSearch={true} />
                        <Pager allowedPageSizes={pageSizes} showPageSizeSelector={true} />
                        <Export enabled={true} allowExportSelectedData={true} />
                        <Column
                            dataField="teacher"
                            caption={formatMessage('teacher')}
                            groupIndex={0}
                        />
                        <Column
                            dataField="title"
                            caption={formatMessage('title')}
                            dataType="string"
                        />
                        <Column
                            dataField="authors"
                            caption={formatMessage('authors')}
                            dataType="string"
                            visible={false}
                        />
                        <Column
                            dataField="conference"
                            caption={formatMessage('conference')}
                            dataType="string"
                            visible={false}
                        />
                        <Column
                            dataField="issuedDate"
                            caption={formatMessage('issuedDate')}
                            dataType="date"
                            width="10%"
                        />
                        <Column
                            dataField="url"
                            caption="Link"
                            dataType="string"
                            visible={false}
                        />
                        <Column
                            dataField="numberOfPage"
                            caption={formatMessage('numberOfPage')}
                            dataType="string"
                            width="7%"
                        />
                        <Column
                            dataField="benefit"
                            caption={formatMessage('benefit')}
                            dataType="string"
                            width="7%"
                        />
                        <Column
                            dataField="first_author"
                            caption={formatMessage('firstAuthor')}
                            dataType="boolean"
                            cellRender={authorDisplay}
                            visible={false}
                        />
                        <Column
                            dataField="corresponding_author"
                            caption={formatMessage('correspondingAuthor')}
                            dataType="string"
                            cellRender={authorDisplay}
                            visible={false}
                        />
                        <Column
                            dataField="typePublish"
                            caption={formatMessage('typePublish')}
                            dataType="string"
                            cellRender={(dataCell) => { return dataCell.value.title; }}
                        />
                        <Column
                            dataField="weight"
                            caption={formatMessage('weight')}
                            dataType="number"
                            visible={false}
                        />
                        <Column
                            dataField="ability"
                            caption={formatMessage('ability')}
                            dataType="number"
                            visible={false}
                        />
                        <Column
                            dataField="knc"
                            caption={formatMessage('knc')}
                            dataType="number"
                            cellRender={kncDisplay}
                            width="10%"
                        />
                        <Summary>
                            <GroupItem
                                column="knc"
                                summaryType="sum"
                                displayFormat={`${formatMessage('total')}: {0}`}
                                showInGroupFooter={true}
                            />
                        </Summary>
                    </DataGrid>
                    <div className="w-full border-2 border-gray-300 rounded-md my-5 p-2" style={{ minHeight: '100px' }}>
                        {selectItem?.title &&
                            <>
                                <div className="text-center">
                                    {`${formatMessage('teacher')}: `}
                                    <b className="text-red-800">{selectItem['teacher']}</b>
                                </div>
                                <div className="grid grid-cols-6 gap-2">
                                    <div className="col-span-5 border-2 border-gray-300 rounded-md p-5 mt-3">
                                        <div>
                                            {`${formatMessage('title')}: `}
                                            <b className="text-red-800">
                                                <a href={selectItem['url']} target="_blank">{selectItem['title']}</a>
                                            </b>
                                        </div>
                                        <div>
                                            {`${formatMessage('authors')}: `}
                                            <b className="text-red-800">{selectItem['authors']}</b>
                                        </div>
                                        <div>
                                            {`${formatMessage('conference')}: `}
                                            <b className="text-red-800">{selectItem['conference']}</b>
                                        </div>
                                        <div>
                                            {`${formatMessage('typePublish')}: `}
                                            <b className="text-red-800">{selectItem['typePublish']['title']}</b>
                                        </div>
                                    </div>
                                    <div className="col-span-1 border-2 border-gray-300 rounded-md p-5 mt-3">
                                        <div>
                                            {`${formatMessage('firstAuthor')}: `}
                                            <b className="text-red-800">
                                                {authorDisplay(selectItem['first_author'])}
                                            </b>
                                        </div>
                                        <div>
                                            {`${formatMessage('correspondingAuthor')}: `}
                                            <b className="text-red-800">
                                                {authorDisplay(selectItem['corresponding_author'])}
                                            </b>
                                        </div>
                                        <div>
                                            {`${formatMessage('numberOfPage')}: `}
                                            <b className="text-red-800">{selectItem['numberOfPage']}</b>
                                        </div>
                                        <div>
                                            {`${formatMessage('benefit')}: `}
                                            <b className="text-red-800">{selectItem['benefit']}</b>
                                        </div>
                                    </div>
                                    <div className="col-span-6 flex justify-center border-2 border-gray-300 rounded-md p-5 mt-3">
                                        <div className="mx-5">
                                            {`${formatMessage('weight')}: `}
                                            <b className="text-red-800">{selectItem['weight']}</b>
                                        </div>
                                        <div className="mx-5">
                                            {`${formatMessage('ability')}: `}
                                            <b className="text-red-800">{selectItem['ability']}</b>
                                        </div>
                                        <div className="mx-5">
                                            {`${formatMessage('knc')}: `}
                                            <b className="text-red-800">{selectItem['knc']}</b>
                                        </div>
                                    </div>
                                </div>
                            </>}
                        {selectItem?.key &&
                            <>
                                <div className="text-center">
                                    {`${formatMessage('teacher')}: `}
                                    <b className="text-red-800">{selectItem['key']}</b>
                                </div>
                                <div className="mt-5 p-5 border-2 border-gray-300 rounded-md">
                                    <div>
                                        {`${formatMessage('total')} ${formatMessage('publication')}: `}
                                        <b className="text-red-800">${selectItem.items.length}</b>
                                    </div>
                                    {selectItem.items.map((element, index) => {
                                        return (
                                            <div>
                                                {`${index + 1}) `}
                                                <b className="text-red-800">{element.title}</b>
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className="mt-5 p-5 border-2 border-gray-300 rounded-md">
                                    {displaySmallChart(selectItem.items)}
                                </div>
                            </>}
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default memo(PublicationList);
