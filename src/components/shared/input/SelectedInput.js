import React, { memo, useEffect, useState } from 'react';
import { useUserSelector } from '../../../contexts/UserContext';
import { useTranslation } from 'react-i18next';
import { isArray } from 'lodash';
import { v4 as uuidv4 } from 'uuid';

const SelectedInput = ({ name, path, label, error, value, onBlur, touched, options, onChange, className, isRequired, placeholder }) => {
    const { t } = useTranslation();
    const [uuid, setUuid] = useState(null);
    const [list, setList] = useState(null);
    const stateValue = useUserSelector(path, '');

    useEffect(() => {
        setUuid(uuidv4());
        setList(uuidv4());
    }, []);

    value = path ? stateValue : value;

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>{label}</span>
                {
                    <div className="relative grid items-center text-justify">
                        <input
                            id={uuid}
                            list={list}
                            name={name}
                            type={'text'}
                            value={value}
                            onBlur={onBlur}
                            onChange={onChange}
                            placeholder={placeholder}
                        />
                        {isArray(options) ?
                            <datalist id={list} className="gird text-justify">
                                {options.map((element, index) => (<option>{element}</option>))}
                            </datalist> : null}
                    </div>
                }

                {error && touched && <p>{error}</p>}
                {isRequired && (
                    <p className="opacity-75 font-normal lowercase" style={{ color: 'red' }}>
                        {t('shared.forms.required')}
                    </p>)}
            </label>
        </div>
    );
};

export default memo(SelectedInput);
