import React, { memo } from "react"
import { isArray } from 'lodash'
import cx from 'classnames'
import { SearchSvg } from "../../Svg";
import { formatMessage } from "devextreme/localization";

const SearchInput = ({ options, className }) => {
    options = isArray(options) ? options : [formatMessage('all')]
    const style = className ? cx('bg-white rounded flex items-center w-full p-3 shadow-sm border border-gray-200', className) : 'bg-white rounded flex items-center w-full p-3 shadow-sm border border-gray-200';

    return (
        <div className={style}>
            <button className="outline-none focus:outline-none">
                <SearchSvg />
            </button>
            <input type="search" placeholder={formatMessage('search')} className="w-full pl-4 text-sm outline-none focus:outline-none bg-transparent" />
            <div className="select">
                <select x-model="image_type" className="text-sm outline-none focus:outline-none bg-transparent">
                    {options.map((element, index) => {
                        if (index == 0) return <option value={index} selected>{element}</option>
                        else return <option value={index}>{element}</option>
                    })}
                </select>
            </div>
        </div >
    )
}

export default memo(SearchInput);
