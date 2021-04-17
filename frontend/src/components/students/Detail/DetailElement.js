import React, { memo } from "react"

const DetailElement = ({ title, text }) => {
    return (
        <div class="grid grid-cols-2">
            <div class="px-4 py-2 font-semibold">{title}</div>
            <div class="px-4 py-2">{text}</div>
        </div>
    )
}

export default memo(DetailElement);
