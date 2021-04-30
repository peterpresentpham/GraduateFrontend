import React, { memo } from "react"
import PieChart, { Legend, Export, Series, Label, Font, Connector } from 'devextreme-react/pie-chart'

const CustomPie = ({ dataSource, title, argumentField, valueField }) => {
    return (
        <PieChart
            palette="Bright"
            dataSource={dataSource}
            title={title}
        >
            <Legend
                orientation="horizontal"
                itemTextPosition="right"
                horizontalAlignment="center"
                verticalAlignment="bottom"
                columnCount={4} />
            <Export enabled={true} />
            <Series argumentField={argumentField} valueField={valueField}>
                <Label
                    visible={true}
                    position="columns"
                    customizeText={(arg) => {
                        return `${arg.valueText} (${arg.percentText})`;
                    }}>
                    <Font size={16} />
                    <Connector visible={true} width={0.5} />
                </Label>
            </Series>
        </PieChart>

    )
}

export default memo(CustomPie);
