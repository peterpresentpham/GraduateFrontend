import React, { memo } from "react"
import PieChart, { Legend, Export, Series, Label, Font, Connector, Title } from 'devextreme-react/pie-chart'
import { useTranslation } from "react-i18next"
import { isArray } from 'lodash'
import cx from 'classnames'

const CustomPie = ({ dataSource, title, argumentField, valueField, textClassName, verticalAlignment = 'bottom' }) => {
    const { t } = useTranslation();

    return (
        <>
            {isArray(dataSource) && dataSource.length > 0 ?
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
                </PieChart> :
                <div className={cx(textClassName, "text-center")}>{t('noData')}</div>}
        </>
    )
}

export default memo(CustomPie);
