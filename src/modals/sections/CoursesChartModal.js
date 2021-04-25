import React, { memo, useContext, useEffect, useRef, useState } from "react"
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import { useTranslation } from "react-i18next"
import { GetAnswerByTeacher } from "../../api/answer"
import { ToastError } from "../../components/shared/CustomToast"
import { JWT } from "../../constants/Common"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import { GetItem } from "../../Storages/ClientStorage"
import BaseModal from "../BaseModal"

am4core.useTheme(am4themes_animated);

const CoursesChartModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState(null)
    const [statistic, setStatistic] = useState([])

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.COURSES_CHART_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
        })
        return () => unbind()
    }, [emitter])

    useEffect(() => {
        (async () => {
            if (open) {
                const result = await GetAnswerByTeacher(data['courseMongoId'], data['classMongoId'], GetItem(JWT, 'local'));
                if (result.status) {
                    let temp = [0, 0, 0, 0];
                    result.data.forEach(element => {
                        if (1 <= element && element < 2) temp[0] += 1;
                        else if (2 <= element && element < 3) temp[1] += 1;
                        else if (3 <= element && element < 4) temp[2] += 1;
                        else temp[3] += 1;
                    });

                    setStatistic([
                        { 'data': temp[0], 'title': t('modal.course.chart.oneTwo') },
                        { 'data': temp[1], 'title': t('modal.course.chart.twoThree') },
                        { 'data': temp[2], 'title': t('modal.course.chart.threeFour') },
                        { 'data': temp[3], 'title': t('modal.course.chart.fourFive') }
                    ]);
                }
                else ToastError(result.data.message);
            }
        })();
    }, [open]);

    useEffect(() => {
        let chart = am4core.create("chartdiv", am4charts.PieChart);
        chart.data = statistic;
        var pieSeries = chart.series.push(new am4charts.PieSeries());
        pieSeries.dataFields.value = "data";
        pieSeries.dataFields.category = "title";
        pieSeries.labels.template.disabled = true;
        pieSeries.ticks.template.disabled = true;
    }, [statistic])

    const onDestroy = () => {
        setData(null)
    }

    return (
        <BaseModal
            ref={modalRef}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${t('modal.course.title')}: ${data ? data.name : null}`}
            style={{ width: '90%' }}
            cancelTitle={t('button.close')}
        >
            {statistic.length > 0 ? <div id="chartdiv" style={{ width: "100%", height: "300px" }}></div> :
                <div>{t('modal.course.chart.error')}</div>}

        </BaseModal>
    )
}

export default memo(CoursesChartModal);
