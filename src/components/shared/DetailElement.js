import React, { memo } from "react"
import cx from 'classnames'

const DetailElement = ({ title, text, div1 = 'col-span-5', div2 = 'col-span-7' }) => {
    return (
        <div className="grid grid-cols-12 gap-2">
            <div className={cx(div1, "px-4 py-2 font-semibold")}>{title}</div>
            <div className={cx(div2, "px-4 py-2")}>{text}</div>
        </div>
    )
}

export default memo(DetailElement);
