import React, { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isArray } from 'lodash';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css';

const SelectedInput = ({ name, label, error, value, onBlur, touched, options, onChange, className, isRequired, placeholder }) => {
    const { t } = useTranslation();
    const [uuid, setUuid] = useState(null);
    const [list, setList] = useState(null);

    useEffect(() => {
        setUuid(uuidv4());
        setList(uuidv4());
    }, []);

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                {label && <span>{label}</span>}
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
                            className={styles.inputBorder}
                        />
                        {isArray(options) ?
                            <datalist id={list} className="absolute h-full">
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
