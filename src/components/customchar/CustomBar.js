import React, { memo } from 'react';
import { Chart, SeriesTemplate, CommonSeriesSettings, Title } from 'devextreme-react/chart';

const CustomBar = ({ dataSource, argumentField, valueField, nameField, text, subtitle }) => {
    return (
        <Chart
            id="chart"
            palette="Soft"
            dataSource={dataSource}>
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
