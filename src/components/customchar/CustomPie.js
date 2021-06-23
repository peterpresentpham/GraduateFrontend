import React, { memo } from "react"
import PieChart, { Legend, Export, Series, Title, Tooltip } from 'devextreme-react/pie-chart'
import { useTranslation } from "react-i18next"
import { isArray } from 'lodash'
import cx from 'classnames'

const CustomPie = ({ dataSource, title, argumentField, valueField, textClassName, verticalAlignment = 'bottom' }) => {
    const { t } = useTranslation();

    const customizeTooltip = (pointInfo) => {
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
                    <Title text={title} />
                    <Series argumentField={argumentField} valueField={valueField} />
                </PieChart> :
                <div className={cx(textClassName, "text-center")}>{t('noData')}</div>}
        </>
    )
}

export default memo(CustomPie);
