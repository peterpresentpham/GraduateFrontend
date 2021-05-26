import { formatMessage } from "devextreme/localization"
import React, { memo, useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import CustomHelmet from "../components/shared/CustomHelmet"
import Input from "../components/shared/input/Input"

const Active = () => {
    const { t } = useTranslation();
    const [code, setCode] = useState();

    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        const userId = query.get('userId');
    }, [])

    return (
        <>
            <CustomHelmet title={formatMessage('activeAccount')} />
            <div className="h-screen bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 flex justify-center items-center">
                <div className="w-2/5">
                    <div className="mb-4 bg-gray-100 shadow-md rounded-md p-10">
                        <label className="block text-grey-darker text-sm font-bold mb-2" for="active">
                            {t('activeCode')}
                        </label>
                        <Input onChange={(e) => setCode(e.target.value)} />
                        <div className="flex items-center justify-center pt-5">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" type="button">
                                {t('submit')}
                            </button>
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-8" type="button">
                                {t('resendActiveCode')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default memo(Active);
