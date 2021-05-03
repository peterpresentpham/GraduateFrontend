import React, { memo, useEffect, useState } from "react"
import Accordion from 'devextreme-react/accordion';

const CustomAccordion = ({ dataSource, collapsible = false, multiple = false, animationDuration = 300, CustomTitle, CustomItem }) => {
    const [selectedItems, setSelectedItems] = useState(null)

    useEffect(() => {
        if (dataSource !== undefined)
            setSelectedItems(dataSource[0])
    }, [dataSource])

    const selectionChanged = (e) => {
        console.log(e);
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
