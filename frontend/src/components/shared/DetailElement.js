import React, { memo } from "react"

const DetailElement = ({ title, text }) => {
    return (
        <div className="grid grid-cols-12">
            <div className="px-4 py-2 col-span-2 font-semibold">{title}</div>
            <div className="px-4 py-2 col-span-10">{text}</div>
        </div>
    )
}

export default memo(DetailElement);
