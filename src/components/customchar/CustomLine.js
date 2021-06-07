import {
    Chart, Series, ArgumentAxis, CommonSeriesSettings, Export, Legend, Margin,
    Title, Subtitle, Tooltip, Grid
} from 'devextreme-react/chart';
import React, { memo, useEffect, useState } from "react"

const CustomLine = ({ dataSource, seriesSource, argumentField, title, subtitle }) => {
    const [visible, setVisible] = useState([]);

    useEffect(() => {
        const temp = [];
        seriesSource.forEach(element => {
            temp.push({
                'name': element.name,
                'value': true
            })
        });
        setVisible(temp);
    }, [seriesSource])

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
                    return <Series
                        visible={visible[index]}
                        key={item.value}
                        valueField={item.value}
                        name={item.name}
                    />
                })
            }
            <Margin bottom={20} />
            <ArgumentAxis discreteAxisDivisionMode="crossLabels">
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
