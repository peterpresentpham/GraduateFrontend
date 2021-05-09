import React, { memo, useContext, useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import SelectedInput from "../../components/shared/input/SelectedInput"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import { AiFillCloseCircle } from 'react-icons/ai'
import { v4 as uuidv4 } from 'uuid';
import cx from 'classnames'

const AddModal = () => {
    const modalRef = useRef(null)
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [uuid, setUuid] = useState(null);
    const [value, setValue] = useState('');
    const [author, setAuthor] = useState('');
    const [style, setStyle] = useState('border-2 rounded flex-shrink-0 hover:text-white focus:outline-none text-green-500 border-green-500 hover:bg-green-500')

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.ADD_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
            setValue(payload['data']);
        })
        return () => unbind()
    }, [emitter])

    const onSubmit = () => {
        setLoading(true);
        data['submit'](value);
        modalRef.current.handleClose()
        setLoading(false);
    }

    const onDestroy = () => {
        setData(null)
        setAuthor(null)
        setValue('')
    }

    const handleAdd = () => {
        let _value = value;
        _value += `, ${author}`;
        setValue(_value);
    }

    const onChanged = (e) => {
        setAuthor(e.target.value);
    }

    const handleDeleteAuthor = (index) => {
        let tempArray = value.split(', ');
        let authors = '';
        var len = tempArray.length;
        for (var i = 0; i < len; i++) {
            if (i != index) {
                if (i == len - 1) authors += tempArray[i];
                else if (i == len - 2 && index == len - 2) authors += tempArray[i];
                else authors += tempArray[i] + ', ';
            }
        }
        setValue(authors);
    }

    const submitAction = (
        <button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
            type="submit" onClick={() => onSubmit()}>
            {loading ? t("button.loading") : t('button.add')}
        </button>
    )

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${t('form.authors')}`}
            style={{ width: '900px' }}
            cancelTitle={t('button.close')}
        >
            {data ?
                <div className="grid grid-cols-4 gap-8">
                    <SelectedInput
                        label={t("form.enterAuthors")}
                        className="col-span-3"
                        options={data['options']}
                        onChange={onChanged}
                    />
                    <button className={cx(style, 'mt-5 mx-2 col-span-1')}
                        onClick={() => handleAdd()}>{t('button.add')}</button>
                    <div className="col-span-4">
                        <label htmlFor={uuid}>
                            <span>{t('form.authors')}</span>
                            <div className="flex flex-col text-justify">
                                <ul className="flex flex-wrap gap-2 my-4 border-solid border-2 p-1 rounded-lg">
                                    {value.split(', ').map((element, index) => {
                                        return (
                                            <li className="flex flex-wrap px-2 py-1 text-xs leading-none items-center text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200">
                                                <span className="align-middle">{element}</span>
                                                <AiFillCloseCircle size="25px" className="pl-2" onClick={() => handleDeleteAuthor(index)} />
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </label>
                    </div>
                </div> : null}
        </BaseModal>
    )
}

export default memo(AddModal);
