import {
    Chart, Series, ArgumentAxis, CommonSeriesSettings, Export, Legend, Margin,
    Title, Subtitle, Tooltip, Grid
} from 'devextreme-react/chart';
import React, { memo } from "react"

const CustomLine = ({ dataSource, seriesSource, argumentField, title, subtitle }) => {
    return (
        <Chart
            palette="Violet"
            dataSource={dataSource}
        >
            <CommonSeriesSettings
                argumentField={argumentField}
                type='line'
            />
            {
                seriesSource.map((item, index) => {
                    return <Series key={item.value} valueField={item.value} name={item.name} />;
                })
            }
            <Margin bottom={20} />
            <ArgumentAxis
                valueMarginsEnabled={false}
                discreteAxisDivisionMode="crossLabels"
            >
                <Grid visible={true} />
            </ArgumentAxis>
            <Legend
                verticalAlignment="bottom"
                horizontalAlignment="center"
                itemTextPosition="bottom"
            />
            <Export enabled={true} />
            <Title text={title}>
                <Subtitle text={subtitle} />
            </Title>
            <Tooltip enabled={true} />
        </Chart>
    )
}

export default memo(CustomLine);
