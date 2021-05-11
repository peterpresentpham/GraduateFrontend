import { formatMessage } from 'devextreme/localization';
import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DateInput = ({ name, label, error, value, onBlur, touched, onChange, className, isRequired, placeholder }) => {
    const [uuid, setUuid] = useState(null);

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>
                    {label}
                </span>
                {
                    <div className="relative grid items-center">
                        <input
                            id={uuid}
                            name={name}
                            type={'date'}
                            value={value}
                            onBlur={onBlur}
                            onChange={onChange}
                            placeholder={placeholder}
                            style={{ textAlign: "justify"}}
                        />
                    </div>
                }

                {error && touched && <p>{error}</p>}
                {isRequired && (
                    <p className="opacity-75 font-normal lowercase" style={{ color: 'red' }}>
                        {formatMessage('required')}
                    </p>)}
            </label>
        </div>
    );
};

export default memo(DateInput);
