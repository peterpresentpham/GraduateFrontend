import React, { memo, useEffect, useState } from "react"
import Accordion from 'devextreme-react/accordion';

const BaseAccordion = ({ dataSource, collapsible = false, multiple = false, animationDuration = 300, CustomTitle, CustomItem, ...props }) => {
    const [selectedItems, setSelectedItems] = useState(null);

    useEffect(() => {
        if (dataSource !== undefined)
            setSelectedItems([dataSource[0]]);
    }, [dataSource])

    const selectionChanged = (e) => {
        let newItems = [...selectedItems];
        e.removedItems.forEach(item => {
            let index = newItems.indexOf(item);
            if (index >= 0) {
                newItems.splice(index, 1);
            }
        });
        if (e.addedItems.length) {
            newItems = [...newItems, ...e.addedItems];
        }
        setSelectedItems(newItems)
    }

    return (
        <Accordion
            dataSource={dataSource}
            collapsible={collapsible}
            multiple={multiple}
            animationDuration={animationDuration}
            selectedItems={selectedItems}
            onSelectionChanged={selectionChanged}
            itemTitleRender={CustomTitle}
            itemRender={CustomItem}
            {...props}
        />
    )
}

export default memo(BaseAccordion);
