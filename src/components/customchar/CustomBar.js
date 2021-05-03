import React, { memo } from 'react';
import { Chart, SeriesTemplate, CommonSeriesSettings, Legend, Title, Tooltip } from 'devextreme-react/chart';

const CustomBar = ({ dataSource, argumentField, valueField, nameField, text, subtitle }) => {
    const sortLegendItems = (items) => {
        return items.map((element, index) => {
            return element;
        })
    }

    return (
        <Chart
            palette="Soft"
            dataSource={dataSource}
        >
            <Legend
                orientation="horizontal"
                itemTextPosition="right"
                horizontalAlignment="center"
                verticalAlignment="bottom"
                columnCount={1}
                customizeItems={sortLegendItems}
            />
            <Tooltip
                enabled={true}
            />
            <CommonSeriesSettings
                argumentField={argumentField}
                valueField={valueField}
                type="bar"
                ignoreEmptyPoints={true}
            />
            <SeriesTemplate nameField={nameField} />
            <Title
                text={text}
                subtitle={subtitle}
            />
        </Chart>
    )
}

export default memo(CustomBar)
