import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { GetDetailByTeacherSemester } from "../../../api/answer";
import { JWT } from "../../../constants/Common";
import { GetItem } from "../../../Storages/ClientStorage";
import CustomPie from "../../customchar/CustomPie";

const CourseEvaluate = ({ semester }) => {
    const { t } = useTranslation();
    const [data, setData] = useState([]);
    const [visible, setVisible] = useState([]);
    const [statistic, setStatistic] = useState([]);

    useEffect(() => {
        (async () => {
            if (semester != undefined) {
                const res = await GetDetailByTeacherSemester(semester['title'], GetItem(JWT, 'local'));
                if (res.status) {
                    setData(res.data);
                    setVisible(new Array(res.data.length).fill(1));
                }
            }
        })();
    }, [semester])

    useEffect(() => {
        var len = visible.length;
        let temp = []
        for (var i = 0; i < len; i++) {
            console.log(data[i]['statistic']);
            if (visible[i] == 1) temp = temp.concat(data[i]['statistic']);
        }
        let temp_result = new Array(4).fill(0);
        console.log(temp);
        temp.forEach(element => {
            if (element >= 1 && element < 2) temp_result[0] += 1;
            else if (element >= 2 && element < 3) temp_result[1] += 1;
            else if (element >= 3 && element < 4) temp_result[2] += 1;
            else temp_result[3] += 1;
        })
        setStatistic([{
            'course': t('modal.course.chart.oneTwo'),
            'value': temp_result[0]
        }, {
            'course': t('modal.course.chart.twoThree'),
            'value': temp_result[1]
        }, {
            'course': t('modal.course.chart.threeFour'),
            'value': temp_result[2]
        }, {
            'course': t('modal.course.chart.fourFive'),
            'value': temp_result[3]
        }]);
    }, [visible, data])

    return (
        <CustomPie
            dataSource={statistic}
            title={t('modal.course.chart.student')}
            argumentField='course'
            valueField='value'
        />
    )
}

export default memo(CourseEvaluate);
