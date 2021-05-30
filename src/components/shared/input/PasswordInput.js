import { formatMessage } from 'devextreme/localization';
import React, { memo, useEffect, useState } from 'react';
import { BiHide, BiShow } from 'react-icons/bi';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css'

const PasswordInput = ({ ref, label, error, touched, isRequired, className, requireText, ...props }) => {
    const [uuid, setUuid] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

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
                            type={showPassword ? 'text' : 'password'}
                            className={isRequired ? styles.inputBorderRequired : styles.inputBorder}
                        />
                        <div className="absolute right-2 h-full flex items-center"
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <BiShow size="20" /> : <BiHide size="20" />}
                        </div>
                    </div>
                }

                {error && touched && <p>{error}</p>}
                {isRequired && (
                    <p className="opacity-75 font-normal lowercase" style={{ color: 'red' }}>
                        {requireText ? requireText : formatMessage('required')}
                    </p>)}
            </label>
        </div>
    )
}

export default memo(PasswordInput);
