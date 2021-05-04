import React, { memo } from 'react';
import { Chart, SeriesTemplate, CommonSeriesSettings, Legend, Title } from 'devextreme-react/chart';

const CustomBar = ({ dataSource, argumentField, valueField, nameField, text, subtitle }) => {
    console.log(dataSource);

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
        </Chart>
    )
}

export default memo(CustomBar)
