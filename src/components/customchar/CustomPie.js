import React, { memo } from "react"
import PieChart, { Legend, Export, Series, Label, Font, Connector, Title } from 'devextreme-react/pie-chart'

const CustomPie = ({ dataSource, title, argumentField, valueField, verticalAlignment = 'bottom' }) => {
    return (
        <PieChart
            palette="Bright"
            dataSource={dataSource}
        >
            <Legend
                orientation="horizontal"
                itemTextPosition="right"
                horizontalAlignment="center"
                verticalAlignment={verticalAlignment}
                columnCount={3}
            />
            <Export enabled={true} />
            <Title text={title} />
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
