import { isFunction } from 'lodash';
import React, { memo, useEffect, useState } from 'react';
import { useUserDispatch, useUserSelector } from '../../../contexts/UserContext';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import { UserEvent } from '../../../constants/ContextEvent';

const Input = ({ name, path, label, error, value, onBlur, touched, onChange, className, isRequired, placeholder, type = 'text' }) => {
    const { t } = useTranslation();
    const [uuid, setUuid] = useState(null);
    const userDispatch = useUserDispatch();
    const stateValue = useUserSelector(path, '');

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    value = path ? stateValue : value;
    onChange = isFunction(onChange)
        ? onChange : (e) => {
            userDispatch({
            	type: UserEvent.ON_INPUT,
            	payload: { path, value: e.target.value },
            });
        };

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>
                    {label}
                </span>
                {(type === 'text' || type === 'date') && (
                    <div className="relative grid items-center">
                        <input
                            id={uuid}
                            name={name}
                            type={type}
                            value={value}
                            onBlur={onBlur}
                            onChange={onChange}
                            placeholder={placeholder}
                            style={{ textAlign: "justify" }}
                        />
                    </div>
                )}

                {error && touched && <p>{error}</p>}
                {isRequired && (
                    <p className="opacity-75 font-normal lowercase" style={{ color: 'red' }}>
                        {t('shared.forms.required')}
                    </p>)}
            </label>
        </div>
    );
};

export default memo(Input);
