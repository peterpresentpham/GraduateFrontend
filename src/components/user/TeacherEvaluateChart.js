import { Chart, CommonSeriesSettings, Export, Legend, ScrollBar, Series, Tooltip } from "devextreme-react/chart";
import React, { memo } from "react"
import { useTranslation } from "react-i18next";

const TeacherEvaluateChart = ({ data, title }) => {
    const { t } = useTranslation();

    const series = [
        { 'value': 'workResult', 'name': t('workResult') },
        { 'value': 'attitude', 'name': t('attitude') }
    ]

    const onLegendClick = (e) => {
        e.target.isVisible() ? e.target.hide() : e.target.show();
    }

    const TooltipTemplate = (info) => {
        return {
            text: `${info.valueText}`
        };
    }

    return (
        <Chart
            title={title}
            dataSource={data}
            onLegendClick={onLegendClick}
        >
            <Export enabled={true} />
            <ScrollBar visible={true} />
            <Legend
                orientation="horizontal"
                itemTextPosition="top"
                horizontalAlignment="center"
                verticalAlignment="bottom"
                columnCount={6}
            />
            <CommonSeriesSettings argumentField="semester_title" type="stackedBar" />
            {series.map((element, index) => {
                return (
                    <Series
                        barWidth="50"
                        valueField={element.value}
                        key={element.name}
                        name={element.name}
                    />
                )
            })}
            <Tooltip
                enabled={true}
                location="edge"
                customizeTooltip={TooltipTemplate}
            />
        </Chart>
    )
}

export default memo(TeacherEvaluateChart);
