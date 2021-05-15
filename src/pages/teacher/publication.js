import cx from 'classnames'
import { isArray } from 'lodash'
import * as styles from './teacher.module.css'
import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { navigate } from "gatsby-link"
import TeacherLayout from "../../components/shared/layout/TeacherLayout"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import { PublicationEvent } from "../../constants/ContextEvent"
import { ToastError, ToastInfo } from "../../components/shared/CustomToast"
import {
    EDIT_PUBLICATION, INACCURACY_PUBLICATION, JWT, LOADING_PUBLICATION,
    NEW_PUBLICATION, OK_PUBLICATION, PENDING_PUBLICATION
} from "../../constants/Common"
import {
    DeletePublication, GetPublicationByTeacher, PermitAccuracyPublication,
    ReturnAccuracyPublication
} from "../../api/publication"
import AccuracyPoint from "../../components/shared/tooltip/AccuracyPoint"
import { usePublicationDispatch, usePublicationSelector } from "../../contexts/PublicationContext"
import CustomPie from '../../components/customchar/CustomPie'
import { formatMessage } from 'devextreme/localization'
import { DataGrid } from 'devextreme-react'
import ArrayStore from 'devextreme/data/array_store'
import { Column, HeaderFilter, Paging, SearchPanel } from 'devextreme-react/data-grid'
import { Export } from 'devextreme-react/chart'
import { exportExcel } from '../../utils'


const Publication = () => {
    const select = ['title', 'otherAuthors', 'authors', 'conference', 'issuedDate', 'url', 'numberOfPage', 'benefit',
        'publication_weight_id', 'status', 'typePublish', 'id', 'main_author', 'first_author', 'corresponding_author', 'weight', 'ability']

    const publications = usePublicationSelector();
    const publicationDispatch = usePublicationDispatch();
    const { emitter } = useContext(ModalContext);
    const [statistic, setStatistic] = useState([0, 0, 0, 0, 0, 0]);
    const [isShow, setShow] = useState(true);
    const dataRef = useRef(null);

    const [focusedRowKey, setFocusedRowKey] = useState(117);
    const [autoNavigateToFocusedRow, setNavidate] = useState(true);
    const [selectItem, setSelectItem] = useState(null);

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
            }
            else navigate('/login');
        })();
    }, []);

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

    const handleEdit = (data) => emitter.emit(ModalEvents.PUBLICATION_MODAL, data)

    const handleAdd = () => emitter.emit(ModalEvents.PUBLICATION_MODAL);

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

    const statusDisplay = (dataCell) => {
        return (
            <AccuracyPoint className={'text-right inline-block'} status={dataCell.value} />
        )
    }

    // Execute delete publication
    const onDeleteSubmit = (publicationId) => {
        DeletePublication(publicationId, GetItem(JWT, 'local')).then(res => {
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_DELETE_PUBLICATION,
                    'payload': {
                        'id': publicationId
                    }
                })
            }
        }).catch(error => ToastError(error));
    }

    // Execute return the accuracy publication
    const onReturnSubmit = async (publicationId) => {
        ReturnAccuracyPublication(publicationId, GetItem(JWT, 'local')).then(res => {
            if (res.status) {
                publicationDispatch({
                    'type': PublicationEvent.ON_EDIT_PUBLICATION,
                    'payload': res.data
                })
            }
        }).catch(error => ToastError(error))
    }

    // Display message modal to user choose cancel or submit return accuracy publication
    const handleReturnAccuracy = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(formatMessage('loadingMessage'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onReturnSubmit,
                'title': formatMessage('message'),
                'param': publication.id,
                'subtitle': formatMessage('returnPublication', {
                    submit: formatMessage('continue'),
                    cancel: formatMessage("cancel")
                })
            });
        }
    }

    // Display message modal to user choose cancel or delete publication
    const handleDelete = (publication) => {
        if (publication.status == LOADING_PUBLICATION) ToastInfo(formatMessage('loadingMessage'))
        else {
            emitter.emit(ModalEvents.MESSAGE_MODAL, {
                'submit': onDeleteSubmit,
                'param': publication.id,
                'title': formatMessage('message'),
                'subtitle': formatMessage('deletePublication', {
                    submit: formatMessage('continue'),
                    cancel: formatMessage("cancel")
                })
            });
        }
    }

    // Permit accuracy publication which admin accuracy
    const handlePermit = async (publication) => {
        const res = await PermitAccuracyPublication(publication.id, GetItem(JWT, 'local'))
        if (res.status) {
            publicationDispatch({
                'type': PublicationEvent.ON_EDIT_PUBLICATION,
                'payload': res.data
            })
        }
        else ToastError(res.data.message);
    }

    const authorDisplay = (dataCell) => {
        if (dataCell.value == true) return formatMessage('true');
        else return formatMessage('false');
    }

    const authorArrayDisplay = (dataCell) => {
        var len = dataCell.length;
        let result = '';
        for (var i = 0; i < len - 1; i++) {
            result += dataCell.value[i] + ', ';
        }
        result += dataCell.value[len - 1];
        return result;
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
                <div className="row-span-5 mr-5">
                    <button className={cx(styles.button, styles.greenButton, 'mt-4')}
                        onClick={() => handleAdd()}>
                        {`${formatMessage('add')} ${formatMessage('publication')}`}
                    </button>
                    <DataGrid
                        dataSource={{
                            store: new ArrayStore({
                                data: publications,
                                key: 'id'
                            }),
                            select: select
                        }}
                        ref={dataRef}
                        showBorders={true}
                        onExporting={onExporting}
                        onExported={onExported}
                        focusedRowEnabled={true}
                        focusedRowKey={focusedRowKey}
                        autoNavigateToFocusedRow={autoNavigateToFocusedRow}
                        onFocusedRowChanging={onFocusedRowChanging}
                        onFocusedRowChanged={onFocusedRowChanged}
                    >
                        <Paging defaultPageSize={5} />
                        <SearchPanel visible={true} />
                        <HeaderFilter visible={true} allowSearch={true} />
                        <Column
                            dataField="title"
                            caption={formatMessage('title')}
                        />
                        <Column
                            dataField="otherAuthors"
                            caption={formatMessage('otherAuthors')}
                            dataType="string"
                            visible={false}
                            cellRender={dataCell => { return dataCell.value.toString() }}
                        />
                        <Column
                            dataField="authors"
                            caption={formatMessage('authors')}
                            dataType="string"
                            visible={false}
                            cellRender={authorArrayDisplay}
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
                            width='10%'
                        />
                        <Column
                            dataField="url"
                            caption="Link"
                            dataType="string"
                            visible={false}
                        />
                        <Column
                            dataField="numberOfPage"
                            caption={formatMessage("numberOfPage")}
                            width='10%'
                        />
                        <Column
                            dataField="benefit"
                            caption={formatMessage("benefit")}
                            width='10%'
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
                            dataField="status"
                            caption={formatMessage('status')}
                            cellRender={statusDisplay}
                            width='10%'
                        />
                        <Export enabled={true} allowExportSelectedData={true} />
                    </DataGrid>
                    <div className="w-full border-2 border-gray-300 rounded-md my-5 p-2" style={{ minHeight: '50px' }}>
                        {selectItem &&
                            <div className="grid grid-cols-12 gap-2">
                                {selectItem.status == PENDING_PUBLICATION ?
                                    <button className={cx(styles.button, styles.greenButton)}
                                        onClick={() => handlePermit(selectItem)}>
                                        {formatMessage('permit')}
                                    </button> :
                                    <>
                                        <button className={cx(styles.button, styles.greenButton)}
                                            onClick={() => handleEdit(selectItem)}>{formatMessage('detail')}
                                        </button>
                                        {selectItem.status == EDIT_PUBLICATION ?
                                            <button className={cx(styles.button, styles.yellowButton)}
                                                onClick={() => handleReturnAccuracy(selectItem)}>
                                                {formatMessage('returnAccuracy')}
                                            </button> : null}
                                        {selectItem.status != LOADING_PUBLICATION ?
                                            <button className={cx(styles.button, styles.yellowButton, styles.toolButton)}
                                                onClick={() => handleDelete(selectItem)}>
                                                {formatMessage('delete')}
                                            </button> : null}
                                    </>}
                            </div>}
                    </div>
                </div>
            </div>
        </TeacherLayout>
    )
}

export default memo(Publication);
