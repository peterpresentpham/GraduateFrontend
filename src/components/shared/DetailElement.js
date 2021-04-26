import React, { memo, useEffect, useState } from "react"
import cx from 'classnames'


const DetailElement = ({ title, text, div = null }) => {
    const [div1, setDiv1] = useState('col-span-2');
    const [div2, setDiv2] = useState('col-span-10');

    useEffect(() => {
        if (div != null && div > 0 && div < 12) {
            let temp = `col-span-${div}`
            setDiv1(temp);
            temp = `col-span-${12 - div}`
            setDiv2(temp);
        }
    }, [div])

    return (
        <div className="grid grid-cols-12">
            <div className={cx(div1, "px-4 py-2 font-semibold")}>{title}</div>
            <div className={cx(div2, "px-4 py-2")}>{text}</div>
        </div>
    )
}

export default memo(DetailElement);
