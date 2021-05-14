import Chart, { CommonSeriesSettings, Series, Tooltip, ValueAxis, Label, Title, Font, Legend } from 'devextreme-react/chart';
import React, { memo, useEffect, useRef, useState } from "react";
import { isEmpty } from 'lodash';
import CustomPie from '../customchar/CustomPie';

const StudentEducationChart = ({ data }) => {
    const [chartData, setChartData] = useState([]);
    const [semesterData, setSemesterData] = useState({});
    const [subData, setSubData] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentPoint, setPoint] = useState(null);
    const chartRef = useRef(null);

    const calculateScore = (value) => {
        if (value == null) return null;
        else if (value < 4) return 0;
        else if (value < 4.9) return 1;
        else if (value < 5.4) return 1.5;
        else if (value < 6.4) return 2;
        else if (value < 6.9) return 2.5;
        else if (value < 7.9) return 3;
        else if (value < 8.4) return 3.5;
        else return 4;
    }

    useEffect(() => {
        if (!isEmpty(data)) {
            let result = {}
            data.forEach(element => {
                if (result[element['semester']] != undefined) result[element['semester']].push(element);
                else result[element['semester']] = [element];
            });
            setSemesterData(result);
            let chartDataTemp = [];
            for (const [key, value] of Object.entries(result)) {
                let gpa = 0;
                var countClass = value.length;
                var total = 0;
                var debt = 0;
                var check = true;
                for (var i = 0; i < countClass; i++) {
                    const finalScore = calculateScore(value[i]['finalScore']);
                    if (finalScore == null) {
                        check = false;
                        break;
                    }
                    gpa += finalScore * value[i]['tc'];
                    total += value[i]['tc'];
                    if (finalScore == 0) debt += value[i]['tc'];
                }
                if (!check) continue;
                gpa /= total;
                chartDataTemp.push({
                    'semester': key,
                    'cpa': 0,
                    'gpa': gpa,
                    'tc': total,
                    'debt': debt
                })
            }
            var len = chartDataTemp.length;
            for (var i = 0; i < len; i++) {
                let cpa = 0;
                if (i == 0) cpa = chartDataTemp[i]['gpa'];
                else {
                    const temp = chartDataTemp[i - 1]['gpa'] * i;
                    cpa = (temp + chartDataTemp[i]['gpa']) / (i + 1);
                    chartDataTemp[i]['tc'] += chartDataTemp[i - 1]['tc'];
                }
                chartDataTemp[i]['cpa'] = cpa;
            }
            setChartData(chartDataTemp);
            for (var i = 0; i < len; i++) {
                chartDataTemp[i]['gpa'] = Math.round(chartDataTemp[i]['gpa'] * 10) / 10;
                chartDataTemp[i]['cpa'] = Math.round(chartDataTemp[i]['cpa'] * 10) / 10;
            }
            setChartData(chartDataTemp);
        }
    }, [data])

    const onPointClick = ({ target: point }) => {
        if (currentPoint == null || point.data['semester'] != currentPoint) {
            setPoint(point.data['semester'])
            const temp = semesterData[point.data['semester']];
            const arrayTemp = [0, 0, 0, 0, 0, 0, 0, 0, 0]
            temp.forEach((element, index) => {
                if (element['processScore'] < 4) arrayTemp[0]++;
                else if (element['processScore'] < 4.9) arrayTemp[1]++;
                else if (element['processScore'] < 5.4) arrayTemp[2]++;
                else if (element['processScore'] < 6.4) arrayTemp[3]++;
                else if (element['processScore'] < 6.9) arrayTemp[4]++;
                else if (element['processScore'] < 7.9) arrayTemp[5]++;
                else if (element['processScore'] < 8.4) arrayTemp[6]++;
                else if (element['processScore'] < 9.4) arrayTemp[7]++;
                else arrayTemp[8]++;
            })
            setSubData([{
                'filter': 'Điểm A+',
                'count': arrayTemp[8]
            }, {
                'filter': 'Điểm A',
                'count': arrayTemp[7]
            }, {
                'filter': 'Điểm B+',
                'count': arrayTemp[6]
            }, {
                'filter': 'Điểm B',
                'count': arrayTemp[5]
            }, {
                'filter': 'Điểm C+',
                'count': arrayTemp[4]
            }, {
                'filter': 'Điểm C',
                'count': arrayTemp[3]
            }, {
                'filter': 'Điểm D+',
                'count': arrayTemp[2]
            }, {
                'filter': 'Điểm D',
                'count': arrayTemp[1]
            }, {
                'filter': 'Điểm F',
                'count': arrayTemp[0]
            },])
            setOpen(true);
        }
        else setOpen(!open);
        chartRef.current.instance.render({ force: true });
    }

    const displayMainChart = () => {
        return (
            <Chart
                ref={chartRef}
                dataSource={chartData}
                onPointClick={onPointClick}
            >
                <CommonSeriesSettings argumentField="semester" />
                <Legend
                    orientation="horizontal"
                    itemTextPosition="top"
                    horizontalAlignment="center"
                    verticalAlignment="bottom"
                    columnCount={5}
                />
                <Series
                    axis="tc"
                    color="#03a9f4"
                    type="bar"
                    barWidth="50"
                    valueField="tc"
                    name="tc"
                />
                <Series
                    axis="score"
                    color="#ffc0bb"
                    type="line"
                    valueField="cpa"
                    name="cpa"
                />
                <Series
                    axis="score"
                    color="#e91e63"
                    type="line"
                    valueField="gpa"
                    name="gpa"
                />
                <ValueAxis name="tc">
                    <Title text="Tín chỉ tích lũy">
                        <Font color="#e91e63" />
                    </Title>
                    <Label>
                        <Font color="#e91e63" />
                    </Label>
                </ValueAxis>
                <ValueAxis name="score" position="right">
                    <Title text="Điểm"><Font color="#03a9f4" /></Title>
                    <Label><Font color="#03a9f4" /></Label>
                </ValueAxis>
                <Title text="Biểu đồ học tập" />
                <Tooltip
                    enabled={true}
                    shared={true}
                />
            </Chart>
        )
    }

    return (
        <div className="grid grid-cols-2 gap-2">
            <div className={open ? 'col-span-1' : 'col-span-2'}>
                {displayMainChart()}
            </div>
            {open &&
                <div className="col-span-1">
                    <CustomPie
                        dataSource={subData}
                        verticalAlignment="bottom"
                        title={currentPoint ? currentPoint : 'có lỗi hiển th'}
                        argumentField='filter'
                        valueField='count'
                    />
                </div>}
        </div>
    )
}

export default memo(StudentEducationChart)
