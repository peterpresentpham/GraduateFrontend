import { formatMessage } from "devextreme/localization";
import React, { memo } from "react";
import DetailElement from "../../shared/DetailElement";

const DetailPublicationDisplay = ({ data }) => {
    const displayAuthors = (authors) => {
        let result = ''
        var len = authors.length;
        for (var i = 0; i < len - 1; i++) result += `${authors[i].name}, `;
        result += authors[len - 1]['name'];
        return result;
    }

    return (
        <div className="col-span-4 grid gap-4 py-1 px-1">
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('title')}
                text={data?.title}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('authors')}
                text={displayAuthors(data?.authors)}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('otherAuthor')}
                text={data?.otherAuthors.toString()}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('conference')}
                text={data?.conference}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('issuedDate')}
                text={data?.issuedDate}
            />
            <div className="grid grid-cols-12">
                <div className="col-span-2 px-4 pt-0.5 font-semibold">Link</div>
                <a href={data?.url} target="_blank" rel="noreferrer" className="col-span-10 px-4 pt-0.5">{data?.url}</a>
            </div>
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('numberOfPage')}
                text={data?.numberOfPage}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('typePublish')}
                text={data?.typePublish.title}
            />
            <DetailElement
                div1='col-span-2' div2='col-span-10'
                title={formatMessage('benefit')}
                text={data?.benefit}
            />
        </div>
    )
}

export default memo(DetailPublicationDisplay);
