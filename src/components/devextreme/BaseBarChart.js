import React, { memo } from 'react';
import { Chart, SeriesTemplate, CommonSeriesSettings, Legend, Title } from 'devextreme-react/chart';
import { Export } from 'devextreme-react/bar-gauge';
import { useTranslation } from "react-i18next";
import { isArray } from 'lodash';

const BaseBarChart = ({ dataSource, argumentField, valueField, nameField, text, subtitle, isLegendVisible = true, ...props }) => {
    const { t } = useTranslation();

    return (
        <>
            {isArray(dataSource) && dataSource.length > 0 ?
                <Chart
                    palette="Soft"
                    dataSource={dataSource}
                    {...props}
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
                </Chart> :
                <div className="text-center">{t('noData')}</div>}
        </>
    )
}

export default memo(BaseBarChart);
