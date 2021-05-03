import React, { memo, useEffect, useState } from "react"
import Accordion from 'devextreme-react/accordion';

const CustomAccordion = ({ dataSource, collapsible = false, multiple = false, animationDuration = 300, CustomTitle, CustomItem }) => {
    console.log(dataSource);
    const [selectedItems, setSelectedItems] = useState(null);

    useEffect(() => {
        if (dataSource !== undefined)
            setSelectedItems([dataSource[0]])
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

    const selectedItemsChanged = (e) => {
        setSelectedItems(e.value)
    }

    const multipleChanged = (e) => {
        setMutiple(e.value);
    }

    const collapsibleChanged = (e) => {
        setCollapsible(e.value)
    }

    const animationDurationChanged = (e) => {
        setAnimation(e.value);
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
        />
    )
}

export default memo(CustomAccordion)
