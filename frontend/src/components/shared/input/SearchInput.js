import React, { memo } from "react"
import { isArray } from 'lodash'
import { SearchSvg } from "../../Svg";
import { useTranslation } from "react-i18next";

const SearchInput = ({ options }) => {
    const { t } = useTranslation();
    options = isArray(options) ? options : [t('shared.all')]

    return (
        <div className="box-wrapper row-span-1">
            <div className=" bg-white rounded flex items-center w-full p-3 shadow-sm border border-gray-200">
                <button className="outline-none focus:outline-none">
                    <SearchSvg />
                </button>
                <input type="search" placeholder={t('user.teacher.publication.searchText')} className="w-full pl-4 text-sm outline-none focus:outline-none bg-transparent" />
                <div className="select">
                    <select x-model="image_type" className="text-sm outline-none focus:outline-none bg-transparent">
                        {options.map((element, index) => {
                            if (index == 0) return <option value={index} selected>{element}</option>
                            else return <option value={index}>{element}</option>
                        })}
                    </select>
                </div>
            </div >
        </div>
    )
}

export default memo(SearchInput);
