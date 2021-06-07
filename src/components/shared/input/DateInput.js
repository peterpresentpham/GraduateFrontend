import { formatMessage } from 'devextreme/localization';
import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DateInput = ({ label, error, touched, className, isRequired, ...props }) => {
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
                            {...props}
                            type={'date'}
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
