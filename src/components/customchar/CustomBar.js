import React, { memo } from 'react';
import { Chart, SeriesTemplate, CommonSeriesSettings, Legend, Title } from 'devextreme-react/chart';
import { Export } from 'devextreme-react/bar-gauge';

const CustomBar = ({ dataSource, argumentField, valueField, nameField, text, subtitle, isLegendVisible = true }) => {

    return (
        <Chart
            palette="Soft"
            dataSource={dataSource}
        >
            <Legend
                visible={isLegendVisible}
                orientation="horizontal"
                itemTextPosition="right"
                horizontalAlignment="center"
                verticalAlignment="bottom"
                columnCount={5}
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
            <Export enabled={true} />
        </Chart>
    )
}

export default memo(CustomBar)
