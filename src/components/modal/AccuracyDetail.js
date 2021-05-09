import React, { memo } from "react"
import { useTranslation } from "react-i18next";
import DetailElement from "../shared/DetailElement";

const AccuracyDetail = ({ data }) => {
    const { t } = useTranslation();

    return (
        <div className="col-span-4 grid gap-4 py-1 px-1" style={{ border: 'solid 1px gray' }}>
            <DetailElement
                title={t('shared.title')}
                text={data?.title}
            />
            <DetailElement
                title={t('user.teacher.publication.mainAuthor')}
                text={data?.mainAuthor}
            />
            <DetailElement
                title={t('user.teacher.publication.authors')}
                text={data?.authors}
            />
            <DetailElement
                title={t('user.teacher.publication.conference')}
                text={data?.conference}
            />
            <DetailElement
                title={t('shared.date')}
                text={data?.issuedDate}
            />
            <div class="grid grid-cols-12">
                <div className="col-span-2 px-4 pt-0.5 font-semibold">{t('shared.url')}</div>
                <a href={data?.url} target="_blank" className="col-span-10 px-4 pt-0.5">{data?.url}</a>
            </div>
            <DetailElement
                title={t('shared.numberOfPage')}
                text={data?.numberOfPage}
            />
            <DetailElement
                title={t('shared.typePublish')}
                text={data?.typePublish}
            />
            <DetailElement
                title={t('shared.benefit')}
                text={data?.benefit}
            />
        </div>
    )
}

export default memo(AccuracyDetail);
