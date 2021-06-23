import Chart, {
    CommonSeriesSettings, Series, ValueAxis, Tooltip,
    Label, Title, Font, Legend
} from 'devextreme-react/chart';
import React, { memo, useEffect, useRef, useState } from "react";
import { isEmpty } from 'lodash';
import BasePieChart from '../devextreme/BasePieChart';
import { Round } from '../../utils';
import { useTranslation } from 'react-i18next';

const StudentEducationChart = ({ data }) => {
    const [chartData, setChartData] = useState([]);
    const [semesterData, setSemesterData] = useState({});
    const [subData, setSubData] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentPoint, setPoint] = useState(null);
    const chartRef = useRef(null);
    const { t } = useTranslation();

    const barValue = [
        { value: 'tc', name: t('accumulation') },
        { value: 'debt', name: t('debt') }
    ]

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
                if (result[element['semester']] !== undefined) result[element['semester']].push(element);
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
                    if (finalScore === 0) debt += value[i]['tc'];
                    else total += value[i]['tc'];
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
            chartDataTemp = chartDataTemp.sort((element1, element2) => {
                return element1['semester'] < element2['semester'];
            })
            var len = chartDataTemp.length;
            for (var i1 = 0; i1 < len; i1++) {
                let cpa = 0;
                if (i1 === 0) cpa = chartDataTemp[i1]['gpa'];
                else {
                    const temp = chartDataTemp[i1 - 1]['gpa'] * i1;
                    cpa = (temp + chartDataTemp[i1]['gpa']) / (i1 + 1);
                    chartDataTemp[i1]['tc'] += chartDataTemp[i1 - 1]['tc'];
                }
                chartDataTemp[i1]['cpa'] = cpa;
            }
            for (var i2 = 0; i2 < len; i2++) {
                chartDataTemp[i2]['gpa'] = Round(chartDataTemp[i2]['gpa'], 2);
                chartDataTemp[i2]['cpa'] = Round(chartDataTemp[i2]['cpa'], 2);
            }
            setChartData(chartDataTemp);
        }
    }, [data])

    const onPointClick = ({ target: point }) => {
        if (currentPoint === null || point.data['semester'] !== currentPoint) {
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
                'filter': `${t('score')} A+`,
                'count': arrayTemp[8]
            }, {
                'filter': `${t('score')} A`,
                'count': arrayTemp[7]
            }, {
                'filter': `${t('score')} B+`,
                'count': arrayTemp[6]
            }, {
                'filter': `${t('score')} B`,
                'count': arrayTemp[5]
            }, {
                'filter': `${t('score')} C+`,
                'count': arrayTemp[4]
            }, {
                'filter': `${t('score')} C`,
                'count': arrayTemp[3]
            }, {
                'filter': `${t('score')} D+`,
                'count': arrayTemp[2]
            }, {
                'filter': `${t('score')} D`,
                'count': arrayTemp[1]
            }, {
                'filter': `${t('score')} F`,
                'count': arrayTemp[0]
            },])
            setOpen(true);
        }
        else setOpen(!open);
        chartRef.current.instance.render({ force: true });
    }

    const onLegendClick = (e) => {
        e.target.isVisible() ? e.target.hide() : e.target.show();
    }

    const customizeTooltip = (info) => {
        return {
            html: `
            <div>
                <div>${info.argument}</div>
                <div>${info.points[0]['seriesName']}: ${info.points[0]['originalValue']}</div>
                <div>${info.points[1]['seriesName']}: ${info.points[1]['originalValue']}</div>
                <div>${info.points[2]['seriesName'].toUpperCase()}: ${info.points[2]['originalValue']}</div>
                <div>${info.points[3]['seriesName'].toUpperCase()}: ${info.points[3]['originalValue']}</div>
            </div>`
        }
    }

    const displayMainChart = () => {
        return (
            <Chart
                ref={chartRef}
                dataSource={chartData}
                onLegendClick={onLegendClick}
                onPointClick={onPointClick}
            >
                <CommonSeriesSettings argumentField="semester" type="stackedBar" />
                <Legend
                    orientation="horizontal"
                    itemTextPosition="top"
                    horizontalAlignment="center"
                    verticalAlignment="bottom"
                    columnCount={5}
                />
                {barValue.map((element, index) => {
                    return (
                        <Series
                            axis="tc"
                            barWidth="50"
                            valueField={element.value}
                            key={element.name}
                            name={element.name}
                        />
                    )
                })}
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
                <ValueAxis name="tc" tick={50} showZero={true}>
                    <Title text={t('accumulation')}><Font color="#e91e63" /></Title>
                    <Label><Font color="#e91e63" /></Label>
                </ValueAxis>
                <ValueAxis name="score" position="right" showZero={true} tick={0.5}>
                    <Title text={t('score')}><Font color="#03a9f4" /></Title>
                    <Label><Font color="#03a9f4" /></Label>
                </ValueAxis>
                <Title text={t('studyChart')} />
                <Tooltip
                    enabled={true}
                    shared={true}
                    customizeTooltip={customizeTooltip}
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
                    <BasePieChart
                        dataSource={subData}
                        verticalAlignment="bottom"
                        title={currentPoint ? currentPoint : t('noData')}
                        argumentField='filter'
                        valueField='count'
                    />
                </div>}
        </div>
    )
}

export default memo(StudentEducationChart)
