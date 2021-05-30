import { SelectBox, TagBox } from "devextreme-react";
import React from 'react';

export const TypePublishComponent = ({ data }) => {
    const onValueChanged = (e) => {
        data.setValue(e.value);
    }
    return (
        <SelectBox
            dataSource={data.column.lookup.dataSource}
            defaultValue={data.value ? data.value.id : null}
            displayExpr="title"
            valueExpr="id"
            onValueChanged={onValueChanged}
        />
    )
}

export const TagBoxComponent = ({ data }) => {
    const onValueChanged = (e) => {
        data.setValue(e.value);
    }

    const onSelectionChanged = () => {
        data.component.updateDimensions();
    }

    return (
        <TagBox
            dataSource={data.column.lookup.dataSource}
            defaultValue={data.value}
            valueExpr={["id", "name"]}
            displayExpr="name"
            applyValueMode="useButtons"
            searchEnabled={true}
            onValueChanged={onValueChanged}
            onSelectionChanged={onSelectionChanged}
        />
    )
}
