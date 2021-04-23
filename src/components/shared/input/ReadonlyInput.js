import React, { memo, useEffect, useState } from 'react';
import { useUserSelector } from '../../../contexts/UserContext';
import { v4 as uuidv4 } from 'uuid';

const Input = ({ name, path, label, value, className, placeholder }) => {
    const [uuid, setUuid] = useState(null);
    const stateValue = useUserSelector(path, '');

    useEffect(() => {
        setUuid(uuidv4());
    }, []);

    value = path ? stateValue : value;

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
                            placeholder={placeholder}
                            style={{ textAlign: "justify"}}
                        />
                    </div>
                }
            </label>
        </div>
    );
};

export default memo(Input);
