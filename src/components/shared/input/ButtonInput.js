import React, { memo, useEffect, useState } from 'react';
import { MdAddCircle } from 'react-icons/md';
import { v4 as uuidv4 } from 'uuid';
import { isFunction } from 'lodash';
import * as styles from './Input.module.css';
import { formatMessage } from 'devextreme/localization';

const ButtonInput = ({ name, label, error, value, onBlur, touched, onChange, onClick, className, isRequired, placeholder }) => {
    const [uuid, setUuid] = useState(null);
    const [data, setData] = useState(null);

    useEffect(() => {
        setUuid(uuidv4());
        setData(value);
    }, [value]);

    onClick = isFunction(onClick) ? onClick : () => { }

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>{label}</span>
                {
                    <div className="relative grid items-center text-justify">
                        <input
                            id={uuid}
                            name={name}
                            type={'text'}
                            value={data}
                            onBlur={onBlur}
                            onChange={onChange}
                            placeholder={placeholder}
                            className={styles.inputBorder}
                        />
                        <MdAddCircle
                            color="#1584e6"
                            size="25px"
                            className="absolute right-0.5"
                            onClick={() => onClick()}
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

export default memo(ButtonInput);
