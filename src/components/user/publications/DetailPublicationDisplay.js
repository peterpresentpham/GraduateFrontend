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
                title={formatMessage('title')}
                text={data?.title}
            />
            <DetailElement
                title={formatMessage('authors')}
                text={displayAuthors(data?.authors)}
            />
            <DetailElement
                title={formatMessage('otherAuthor')}
                text={data?.otherAuthors.toString()}
            />
            <DetailElement
                title={formatMessage('conference')}
                text={data?.conference}
            />
            <DetailElement
                title={formatMessage('issuedDate')}
                text={data?.issuedDate}
            />
            <div className="grid grid-cols-12">
                <div className="col-span-2 px-4 pt-0.5 font-semibold">Link</div>
                <a href={data?.url} target="_blank" className="col-span-10 px-4 pt-0.5">{data?.url}</a>
            </div>
            <DetailElement
                title={formatMessage('numberOfPage')}
                text={data?.numberOfPage}
            />
            <DetailElement
                title={formatMessage('typePublish')}
                text={data?.typePublish.title}
            />
            <DetailElement
                title={formatMessage('benefit')}
                text={data?.benefit}
            />
        </div>
    )
}

export default memo(DetailPublicationDisplay);
