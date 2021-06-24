import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css';
import cx from 'classnames';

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
                            className={cx(styles.inputBorder, 'text-justify')}
                        />
                    </div>
                }
            </label>
        </div>
    );
};

export default memo(ReadonlyInput);
