import { formatMessage } from "devextreme/localization"
import React, { memo } from "react"

const CompareElement = ({ title, text, compareText }) => {
    return compareText === undefined ? (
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

const EditPublicationDisplay = ({ originData, editData }) => {
    const displayAuthors = (authors) => {
        if (authors === undefined) return undefined;
        let result = ''
        var len = authors.length;
        for (var i = 0; i < len - 1; i++) result += `${authors[i].name}, `;
        result += authors[len - 1]['name'];
        return result;
    }

    return (
        <div className="col-span-4 grid gap-4 py-1 px-1">
            <CompareElement
                title={formatMessage('title')}
                text={originData?.title}
                compareText={editData?.title}
            />
            <CompareElement
                title={formatMessage('authors')}
                text={displayAuthors(originData?.authors)}
                compareText={displayAuthors(editData?.authors)}
            />
            <CompareElement
                title={formatMessage('otherAuthor')}
                text={originData?.otherAuthors.toString()}
                compareText={editData?.otherAuthors === undefined ? undefined : editData?.otherAuthors.toString()}
            />
            <CompareElement
                title={formatMessage('conference')}
                text={originData?.conference}
                compareText={editData?.conference}
            />
            <CompareElement
                title={formatMessage('issuedDate')}
                text={originData?.issuedDate}
                compareText={editData?.issuedDate}
            />
            <div className="grid grid-cols-12">
                <div className="col-span-2 px-4 pt-0.5 font-semibold">Link</div>
                {editData?.url === undefined ?
                    <a href={originData?.url} target="_blank" rel="noreferrer" className="col-span-10 px-4 pt-0.5">{originData?.url}</a>
                    :
                    <div className="col-span-10 px-4 pt-0.5">
                        <a href={originData?.url} target="_blank" rel="noreferrer" className="bg-green-500">{originData?.url}</a>
                        <a href={originData?.url} target="_blank" rel="noreferrer" className="bg-red-500">{editData?.url}</a>
                    </div>}
            </div>
            <CompareElement
                title={formatMessage('numberOfPage')}
                text={originData?.numberOfPage}
                compareText={editData?.numberOfPage}
            />
            <CompareElement
                title={formatMessage('typePublish')}
                text={originData?.typePublish.title}
                compareText={editData?.typePublish.title}
            />
            <CompareElement
                title={formatMessage('benefit')}
                text={originData?.benefit}
                compareText={editData?.benefit}
            />
        </div>
    )
}

export default memo(EditPublicationDisplay);
