import React, { memo } from "react"
import PieChart, { Legend, Export, Series, Tooltip } from 'devextreme-react/pie-chart'
import { useTranslation } from "react-i18next"
import { isArray } from 'lodash'
import cx from 'classnames'

const BasePieChart = ({ dataSource, tooltipText, argumentField, valueField, textClassName, verticalAlignment = 'bottom', ...props }) => {
    const { t } = useTranslation();

    const customizeTooltip = (pointInfo) => {
        if (tooltipText != null) return {
            text: `${pointInfo.argumentText}<br/>${pointInfo.valueText} ${tooltipText}`
        };
        return {
            text: `${pointInfo.argumentText}<br/>${pointInfo.valueText}`
        };
    }

    return (
        <>
            {isArray(dataSource) && dataSource.length > 0 ?
                <PieChart
                    palette="Bright"
                    dataSource={dataSource}
                    {...props}
                >
                    <Tooltip
                        enabled={true}
                        customizeTooltip={customizeTooltip}
                    />
                    <Legend
                        orientation="horizontal"
                        itemTextPosition="right"
                        horizontalAlignment="center"
                        verticalAlignment={verticalAlignment}
                        columnCount={3}
                    />
                    <Export enabled={true} />
                    <Series argumentField={argumentField} valueField={valueField} />
                </PieChart> :
                <div className={cx(textClassName, "text-center")}>{t('noData')}</div>}
        </>
    )
}

export default memo(BasePieChart);
