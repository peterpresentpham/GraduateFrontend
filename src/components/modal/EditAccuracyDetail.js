import React, { memo } from "react"
import { useTranslation } from "react-i18next"

const CompareElement = ({ title, text, compareText }) => {
    return text === compareText ? (
        <div className="grid grid-cols-12">
            <div className="col-span-2 px-4 pt-0.5 font-semibold">{title}</div>
            <div className="col-span-10 px-4 pt-0.5">{text}</div>
        </div>
    ) : (
        <div className="grid grid-cols-12">
            <div className="col-span-2 px-4 pt-0.5 font-semibold">{title}</div>
            <div className="col-span-10 px-4 pt-0.5">
                <div className="bg-red-500">{text}</div>
                <div className="bg-green-500">{compareText}</div>
            </div>
        </div>
    )
}

const EditAccuracyDetail = ({ originData, editData }) => {
    const { t } = useTranslation();

    return (
        <div className="col-span-4 grid gap-4 py-1 px-1" style={{ border: 'solid 1px gray' }}>
            <CompareElement
                title={t('shared.title')}
                text={originData?.title}
                compareText={editData?.title}
            />
            <CompareElement
                title={t('user.teacher.publication.mainAuthor')}
                text={originData?.mainAuthor}
                compareText={editData?.mainAuthor}
            />
            <CompareElement
                title={t('user.teacher.publication.authors')}
                text={originData?.authors}
                compareText={editData?.authors}
            />
            <CompareElement
                title={t('user.teacher.publication.conference')}
                text={originData?.conference}
                compareText={editData?.conference}
            />
            <CompareElement
                title={t('shared.date')}
                text={originData?.issuedDate}
                compareText={editData?.issuedDate}
            />
            <div class="grid grid-cols-12">
                <div className="col-span-2 px-4 pt-0.5 font-semibold">{t('shared.url')}</div>
                {originData?.url === editData?.url ?
                    <a href={originData?.url} target="_blank" className="col-span-10 px-4 pt-0.5">{originData?.url}</a>
                    :
                    <div className="col-span-10 px-4 pt-0.5">
                        <a href={originData?.url} target="_blank" className="bg-green-500">{originData?.url}</a>
                        <a href={originData?.url} target="_blank" className="bg-red-500">{editData?.url}</a>
                    </div>}
            </div>
            <CompareElement
                title={t('shared.numberOfPage')}
                text={originData?.numberOfPage}
                compareText={editData?.numberOfPage}
            />
            <CompareElement
                title={t('shared.typePublish')}
                text={originData?.typePublish}
                compareText={editData?.typePublish}
            />
            <CompareElement
                title={t('shared.benefit')}
                text={originData?.benefit}
                compareText={editData?.benefit}
            />
        </div>
    )
}

export default memo(EditAccuracyDetail)
