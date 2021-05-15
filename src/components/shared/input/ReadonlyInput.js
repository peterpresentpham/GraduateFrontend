import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css';

const ReadonlyInput = ({ name, label, value, className }) => {
    const [uuid, setUuid] = useState(null);

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    return (
        <div className={className}>
            <label htmlFor={uuid}>
                <span>{label}</span>
                {
                    <div className="relative grid items-center">
                        <input
                            id={uuid}
                            name={name}
                            type={'text'}
                            value={value}
                            readonly
                            style={{ textAlign: "justify" }}
                            className={styles.inputBorder}
                        />
                    </div>
                }
            </label>
        </div>
    );
};

export default memo(ReadonlyInput);
