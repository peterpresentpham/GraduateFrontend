import { isArray } from 'lodash'
import React, { memo, useCallback, useEffect, useState } from "react"
import { navigate } from "gatsby-link"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import { GetItem } from "../../Storages/ClientStorage"
import { PublicationEvent } from "../../constants/ContextEvent"
import {
    EDIT_PUBLICATION, INACCURACY_PUBLICATION, JWT, LOADING_PUBLICATION,
    NEW_PUBLICATION, OK_PUBLICATION, PENDING_PUBLICATION
} from "../../constants/Common"
import { AddNewPublication, EditPublication, GetAllWeightTitles, GetPublicationByTeacher } from "../../api/publication"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { usePublicationDispatch, usePublicationSelector } from "../../contexts/PublicationContext"
import CustomPie from '../../components/customchar/CustomPie'
import { formatMessage } from 'devextreme/localization'
import DataGrid, {
    Column, Editing, HeaderFilter, Paging, SearchPanel,
    Form, Lookup, PatternRule, RequiredRule
} from 'devextreme-react/data-grid'
import { LoadPanel } from 'devextreme-react/load-panel';
import { Export } from 'devextreme-react/chart'
import { exportExcel } from '../../utils'
import { Item } from 'devextreme-react/form'
import { GetAllTeacherName } from '../../api/user'
import { ToastError, ToastSuccess } from '../../components/shared/CustomToast'
import { TagBoxComponent, TypePublishComponent } from '../../components/user/PublicationHelp';

const Publication = () => {
    const publications = usePublicationSelector();
    const publicationDispatch = usePublicationDispatch();
    const [statistic, setStatistic] = useState([0, 0, 0, 0, 0, 0]);
    const [isShow, setShow] = useState(true);
    const [allName, setAllName] = useState([]);
    const [allType, setAllType] = useState([]);
    const [isLoading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            const jwt = GetItem(JWT, 'local');
            if (jwt != undefined) {
                const publications = await GetPublicationByTeacher(jwt);
                if (publications.status) {
                    publicationDispatch({
                        'type': PublicationEvent.INIT_PUBLICATION,
                        'payload': publications.data
                    })
                }
                else ToastError(publications.data);
            }
            else navigate('/login');
        })();
    }, []);

    useEffect(() => {
        (async () => {
            const res = await GetAllTeacherName(GetItem(JWT, 'local'));
            if (res.status) {
                setAllName(res.data);
            }

            const res1 = await GetAllWeightTitles(GetItem(JWT, 'local'));
            if (res1.status) {
                setAllType(res1.data);
            }
        })()
    }, [])

    useEffect(() => {
        if (isArray(publications)) {
            let temp = [0, 0, 0, 0, 0, 0, 0]
            publications.forEach(element => {
                if (element.status == OK_PUBLICATION) temp[0] += 1;
                else if (element.status == LOADING_PUBLICATION) temp[1] += 1;
                else if (element.status == EDIT_PUBLICATION) temp[2] += 1;
                else if (element.status == INACCURACY_PUBLICATION) temp[3] += 1;
                else if (element.status == NEW_PUBLICATION) temp[4] += 1;
                else if (element.status == PENDING_PUBLICATION) temp[5] += 1;
                else temp[6] += 1;
            })
            if (temp[0] + temp[1] + temp[2] + temp[3] + temp[4] + temp[5] + temp[6] === 0) setShow(false);
            else setShow(true);
            setStatistic([{
                publication: formatMessage('okPublication'),
                value: temp[0]
            }, {
                publication: formatMessage('loadingPublication'),
                value: temp[1]
            }, {
                publication: formatMessage('editPublication'),
                value: temp[2]
            }, {
                publication: formatMessage('inaccuracyPublication'),
                value: temp[3]
            }, {
                publication: formatMessage('newPublication'),
                value: temp[4]
            }, {
                publication: formatMessage('pendingPublication'),
                value: temp[5]
            }, {
                publication: formatMessage('existPublication'),
                value: temp[6]
            }])
        }
    }, [publications])

    const authorArrayDisplay = (dataCell) => {
        var len = dataCell.value.length;
        let result = '';
        for (var i = 0; i < len - 1; i++) {
            result += dataCell.value[i]['name'] + ', ';
        }
        result += dataCell.value[len - 1]['name'];
        return result;
    }

    const statusDisplay = (dataCell) => {
        return (
            <AccuracyPoint className={'text-right inline-block'} status={dataCell.value} />
        )
    }

    const authorDisplay = (dataCell) => {
        if (dataCell.value == true) return formatMessage('true');
        else return formatMessage('false');
    }

    const onExporting = (e) => {
        e.component.beginUpdate();
        e.component.columnOption("authors", "visible", true);
        e.component.columnOption("otherAuthors", "visible", true);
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
        e.component.columnOption("otherAuthors", "visible", false);
        e.component.columnOption("conference", "visible", false);
        e.component.columnOption("url", "visible", false);
        e.component.columnOption("first_author", "visible", false);
        e.component.columnOption("corresponding_author", "visible", false);
        e.component.columnOption("weight", "visible", false);
        e.component.columnOption("ability", "visible", false);
        e.component.endUpdate();
    }

    const saveChanged = async (changes) => {
        if (changes.type == 'insert') {
            setLoading(true);
            const res = await AddNewPublication(changes.data, GetItem(JWT, 'local'));
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_CREATE_PUBLICATION,
                    'payload': res.data
                })
                changes.data = res.data;
                ToastSuccess('Tạo công bố thành công');
            }
            else ToastError('Tạo công bố  thất bại');
            setLoading(false);
        }
        else if (changes.type == 'update') {
            const id = changes.key.id;
            setLoading(true);
            const res = await EditPublication(id, changes.data, GetItem(JWT, 'local'));
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_EDIT_PUBLICATION,
                    'payload': res.data
                })
                changes.data = res.data;
                ToastSuccess('Chỉnh sửa thành công');
            }
            else ToastError('Chỉnh sửa không thành công');
            setLoading(false);
        }
    }

    const onSaving = useCallback((e) => {
        e.cancel = true;
        e.promise = saveChanged(e.changes[0]);
    }, []);

    const onSaved = (e) => {

    }

    return (
        <TeacherLayout>
            <div className="box col-span-5 grid grid-rows-6 gap-4" style={{ display: 'block' }}>
                <div className="box-wrapper row-span-1">
                    {isShow > 0 ?
                        <CustomPie
                            dataSource={statistic}
                            title={formatMessage('publication')}
                            argumentField='publication'
                            valueField='value'
                        /> : null}

                </div>
                <div className="row-span-5 mr-5 mt-5">
                    <LoadPanel
                        position={{ of: '#gridContainer' }}
                        visible={isLoading}
                    />
                    <DataGrid
                        id="gridContainer"
                        dataSource={publications}
                        showBorders={true}
                        onExporting={onExporting}
                        onExported={onExported}
                        onSaving={onSaving}
                        onSaved={onSaved}
                    >
                        <Editing
                            mode="form"
                            allowUpdating={true}
                            allowAdding={true}
                            allowDeleting={true}
                        >
                            <Form>
                                <Item colSpan={2} colCount={2} itemType="group" caption="Thông tin của công bố khoa học">
                                    <Item colSpan={2} dataField="title" />
                                    <Item colSpan={2} dataField="url" />
                                    <Item colSpan={2} dataField="conference" />
                                    <Item colSpan={1} dataField="issuedDate" />
                                    <Item colSpan={1} dataField="typePublish" />
                                </Item>
                                <Item colCount={3} itemType="group" caption="Thông tin tác giả">
                                    <Item colSpan={3} dataField="otherAuthors" />
                                    <Item colSpan={3} dataField="authors" />
                                    <Item colSpan={1} dataField="first_author" />
                                    <Item colSpan={1} dataField="main_author" />
                                    <Item colSpan={1} dataField="corresponding_author" />
                                </Item>
                                <Item colCount={2} itemType="group" caption="Thông tin khác">
                                    <Item colSpan={2} dataField="numberOfPage" editorType="dxNumberBox" />
                                    <Item colSpan={2} dataField="benefit" editorType="dxNumberBox" />
                                    <Item colSpan={1} dataField="weight" />
                                    <Item colSpan={1} dataField="ability" />
                                </Item>
                            </Form>
                        </Editing>
                        <Paging defaultPageSize={5} />
                        <SearchPanel visible={true} />
                        <HeaderFilter visible={true} allowSearch={true} />
                        <Column
                            dataField="title"
                            caption={formatMessage('title')}
                        >
                            <RequiredRule />
                        </Column>
                        <Column
                            dataField="otherAuthors"
                            caption={formatMessage('otherAuthor')}
                            dataType="string"
                            visible={false}
                            cellRender={dataCell => { return dataCell.value.toString() }}
                        />
                        <Column
                            dataField="authors"
                            caption={formatMessage('authors')}
                            dataType="string"
                            cellRender={authorArrayDisplay}
                            editCellComponent={TagBoxComponent}
                            visible={false}
                        >
                            <Lookup
                                dataSource={allName}
                                valueExpr="id"
                                displayExpr="name"
                            />
                        </Column>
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
                            width='10%'
                        />
                        <Column
                            dataField="url"
                            caption="Link"
                            dataType="string"
                            visible={false}
                        >
                            <PatternRule
                                message="Nhập đúng định dạng đường link"
                                pattern={/[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/}
                            />
                        </Column>
                        <Column
                            dataField="numberOfPage"
                            caption={formatMessage("numberOfPage")}
                            width='7%'
                        />
                        <Column
                            dataField="benefit"
                            caption={formatMessage("benefit")}
                            width='7%'
                        />
                        <Column
                            dataField="main_author"
                            caption={formatMessage('mainAuthor')}
                            cellRender={authorDisplay}
                            dataType="boolean"
                            visible={false}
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
                            dataType="boolean"
                            cellRender={authorDisplay}
                            visible={false}
                        />
                        <Column
                            dataField="typePublish"
                            caption={formatMessage('typePublish')}
                            dataType="string"
                            cellRender={(dataCell) => { return dataCell.value?.title; }}
                            editCellComponent={TypePublishComponent}
                        >
                            <RequiredRule />
                            <Lookup
                                dataSource={allType}
                                valueExpr="id"
                                displayExpr="title"
                            />
                        </Column>
                        <Column
                            dataField="weight"
                            caption={formatMessage('weight')}
                            dataType="number"
                            visible={false}
                            allowEditing={false}
                        />
                        <Column
                            dataField="ability"
                            caption={formatMessage('ability')}
                            dataType="number"
                            allowEditing={false}
                            visible={false}
                        />
                        <Column
                            dataField="status"
                            caption={formatMessage('status')}
                            cellRender={statusDisplay}
                            allowEditing={false}
                            width='10%'
                        />
                        <Export enabled={true} allowExportSelectedData={true} />
                    </DataGrid>
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Publication);
