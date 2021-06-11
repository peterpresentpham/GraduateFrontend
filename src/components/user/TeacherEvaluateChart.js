import { Chart, CommonSeriesSettings, Export, Legend, ScrollBar, Series } from "devextreme-react/chart";
import React, { memo } from "react"
import { useTranslation } from "react-i18next";

const TeacherEvaluateChart = ({ data, title }) => {
    const { t } = useTranslation();

    const series = [
        { value: 'conscientious', name: t('conscientious') },
        { value: 'compliance', name: t('compliance') },
        { value: 'cooperate', name: t('cooperate') },
        { value: 'serve', name: t('serve') },
        { value: 'course', name: t('course') },
        { value: 'research', name: t('research') }
    ];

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
