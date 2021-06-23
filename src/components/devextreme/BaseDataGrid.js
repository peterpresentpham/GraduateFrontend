import { DataGrid } from "devextreme-react";
import React, { memo } from "react";
import { isFunction } from 'lodash';
import { exportExcel, onFocusedRowChanging } from '../../utils/index';
import { Export, HeaderFilter, Pager, Paging, SearchPanel, Sorting } from "devextreme-react/data-grid";

const BaseDataGrid = ({ exportExcelFunction, onFocusedRowChangingFunction, children, ...props }) => {
    exportExcelFunction = isFunction(exportExcelFunction) ? exportExcelFunction : exportExcel;
    onFocusedRowChangingFunction = isFunction(onFocusedRowChangingFunction) ? onFocusedRowChangingFunction : onFocusedRowChanging;

    return (
        <DataGrid
            onExporting={exportExcelFunction}
            onFocusedRowChanging={onFocusedRowChangingFunction}
            showBorders={true}
            showColumnLines={true}
            showRowLines={true}
            showBorders={true}
            rowAlternationEnabled={true}
            class="dx-swatch-dark"
            {...props}
        >
            <Paging defaultPageSize={10} />
            <Pager
                visible={true}
                allowedPageSizes={[5, 10, 20, 40]}
                showPageSizeSelector={true}
                showInfo={true}
                showNavigationButtons={true}
            />
            <SearchPanel visible={true} />
            <Sorting mode="multiple" />
            <HeaderFilter visible={true} allowSearch={true} />
            <Export enabled={true} allowExportSelectedData={true} />
            {children}
        </DataGrid>
    )
}

export default memo(BaseDataGrid);
