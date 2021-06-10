import { Chart, CommonSeriesSettings, Export, Legend, ScrollBar, Series } from "devextreme-react/chart";
import { formatMessage } from "devextreme/localization";
import React, { memo } from "react"

const series = [
    { value: 'conscientious', name: formatMessage('conscientious') },
    { value: 'compliance', name: formatMessage('compliance') },
    { value: 'cooperate', name: formatMessage('cooperate') },
    { value: 'serve', name: formatMessage('serve') },
    { value: 'course', name: formatMessage('course') },
    { value: 'research', name: formatMessage('research') }
];

const TeacherEvaluateChart = ({ data, title }) => {
    const onLegendClick = (e) => {
        e.target.isVisible() ? e.target.hide() : e.target.show();
    }

    return (
        <Chart
            title={title}
            dataSource={data}
            onLegendClick={onLegendClick}
        >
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
            <Export enabled={true} />
            <ScrollBar visible={true} />
        </Chart>
    )
}

export default memo(TeacherEvaluateChart);
