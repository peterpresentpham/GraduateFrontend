import Chart, {
    ArgumentAxis, CommonSeriesSettings, Legend, Series,
    Tooltip, ValueAxis, ConstantLine, Label
} from 'devextreme-react/chart';
import React, { memo } from "react";

const demoData = [
    {
        'semester': '20181',
        'cpa': '2.7',
        'gpa': '2.7',
        'tc': '50',
        'debt': '0'
    },
    {
        'semester': '20182',
        'cpa': '3',
        'gpa': '2.8',
        'tc': '70',
        'debt': '0'
    },
    {
        'semester': '20191',
        'cpa': '3.2',
        'gpa': '3',
        'tc': '89',
        'debt': '0'
    },
    {
        'semester': '20192',
        'cpa': '3.0',
        'gpa': '3.1',
        'tc': '107',
        'debt': '0'
    }
]

const StudentEducationChart = ({ data }) => {
    const customizeTooltip = (pointInfo) => {
        return (
            '123'
        )
    }

    return (
        <Chart
            title="Biểu đồ học tập"
            dataSource={demoData}
            palette="Harmony Light"
        >
            <CommonSeriesSettings argumentField="semester" />
            <Series
                name="Tín chỉ tích lũy"
                barWidth={50}
                valueField="tc"
                axis="tc"
                type="bar"
                color="#fac29a"
            />
            <Series
                name="CPA"
                valueField="cpa"
                axis="score"
                type="line"
                color="#6b71c3"
            />
            <Series
                name="GPA"
                valueField="gpa"
                axis="score"
                type="line"
                color="#6b71c3"
            />
            {/* <ArgumentAxis>
                <Label overlappingBehavior="stagger" />
            </ArgumentAxis> */}
            <ValueAxis
                name="tc"
                position="left"
                tickInterval={50}
                showZero={true}
            />
            <ValueAxis
                name="score"
                position="right"
                tickInterval={1}
                minValueMargin={0}
                maxValueMargin={4}
                valueMarginsEnabled={true}
            >
                {/* <ConstantLine
                    value={3.6}
                    width={2}
                    color="#fc3535"
                    dashStyle="dash"
                >
                    <Label visible={false} />
                </ConstantLine> */}
            </ValueAxis>
            <Tooltip
                enabled={true}
                shared={true}
                customizeTooltip={customizeTooltip}
            />
            <Legend
                verticalAlignment="top"
                horizontalAlignment="center"
            />
        </Chart>
    )
}

export default memo(StudentEducationChart)
