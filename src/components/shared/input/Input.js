import React, { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css'

const Input = ({ ref, name, label, error, value, onBlur, touched, onChange, className, isRequired, placeholder, isText = true }) => {
    const { t } = useTranslation();
    const [uuid, setUuid] = useState(null);

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>{label}</span>
                {
                    <div className="relative grid items-center text-justify">
                        <input
                            ref={ref}
                            id={uuid}
                            name={name}
                            type={isText ? 'text' : 'number'}
                            value={value}
                            onBlur={onBlur}
                            onChange={onChange}
                            placeholder={placeholder}
                            className={styles.inputBorder}
                        />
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

export default memo(Input);
