import React, { memo, useContext, useEffect, useRef, useState } from "react"
import ModalEvents from "../../constants/ModalEvents"
import ModalContext from "../../contexts/ModalContext"
import BaseModal from "../BaseModal"
import { AiFillCloseCircle } from 'react-icons/ai'
import { v4 as uuidv4 } from 'uuid';
import cx from 'classnames'
import Input from "../../components/shared/input/Input"
import { isArray } from 'lodash';
import * as styles from '../BaseModal.module.css'
import { formatMessage } from "devextreme/localization"

const AddModal = () => {
    const modalRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [uuid, setUuid] = useState(null);
    const [value, setValue] = useState([]);
    const [author, setAuthor] = useState('');

    const { emitter } = useContext(ModalContext)

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    useEffect(() => {
        const unbind = emitter.on(ModalEvents.ADD_MODAL, (payload) => {
            setOpen(true)
            setData(payload)
            if (isArray(payload['data'])) setValue(payload['data']);
            else setValue([]);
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
        // setData(null)
        // setAuthor(null)
        // setValue([])
    }

    const handleAdd = () => {
        let _value = value;
        if (!_value.includes(author)) _value.push(author);
        setValue(_value);
        setAuthor('');
    }

    const onChanged = (e) => {
        setAuthor(e.target.value);
    }

    const handleDeleteAuthor = (index) => {
        let temp = []
        value.forEach((element, _index) => {
            if (index !== _index) temp.push(element);
        })
        setValue(temp);
    }

    const submitAction = (
        <button className="focus:outline-none p-2 border-2 rounded flex-shrink-0 ml-2 bg-red-700 border-red-700 text-white"
            type="submit" onClick={() => onSubmit()}>
            {loading ? formatMessage("loading") : formatMessage('add')}
        </button>
    )

    return (
        <BaseModal
            ref={modalRef}
            action={submitAction}
            onDestroy={onDestroy}
            state={[open, setOpen]}
            title={`${formatMessage('authors')}`}
            style={{ width: '900px' }}
            cancelTitle={formatMessage('close')}
        >
            {data ?
                <div className="grid grid-rows-3 gap-8">
                    <div className="row-span-1 grid grid-cols-4 gap-2">
                        <Input
                            className="col-span-3"
                            onChange={onChanged}
                            value={author}
                        />
                        <button className={cx(styles.buttonAdd, 'my-1 col-span-1 h-full')}
                            onClick={() => handleAdd()}>
                            {formatMessage('add')}
                        </button>
                    </div>
                    <div className="row-span-2">
                        <label htmlFor={uuid}>
                            <span>{formatMessage('authors')}</span>
                            <div className="flex flex-col text-justify">
                                <ul className="flex flex-wrap gap-2 my-4 border-solid border-2 p-1 rounded-lg">
                                    {value.map((element, index) => {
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
