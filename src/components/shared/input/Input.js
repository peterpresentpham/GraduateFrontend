import { formatMessage } from 'devextreme/localization';
import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css'

const Input = ({ ref, label, error, touched, isRequired, className, requireText, ...props }) => {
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
                            {...props}
                            className={isRequired ? styles.inputBorderRequired : styles.inputBorder}
                        />
                    </div>
                }

                {error && touched && <p>{error}</p>}
                {isRequired && (
                    <p className="opacity-75 font-normal lowercase" style={{ color: 'red' }}>
                        {requireText ? requireText : formatMessage('required')}
                    </p>)}
            </label>
        </div>
    );
};

export default memo(Input);
