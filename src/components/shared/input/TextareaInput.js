import React, { memo, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css'
import { formatMessage } from 'devextreme/localization';

const TextareaInput = ({ name, label, error, value, onBlur, touched, onChange, className, isRequired, placeholder, row = 4 }) => {
	const [uuid, setUuid] = useState(null);

	useEffect(() => {
		setUuid(uuidv4());
	}, []);

	return (
		<div className={className}>
			<label htmlFor={uuid}>
				<span>
					{label}{' '} {isRequired && (
						<span className="opacity-75 font-normal lowercase">
							({formatMessage('required')})
						</span>
					)}
				</span>
				<div className="flex flex-col text-justify">
					<textarea
						id={uuid}
						rows={row}
						name={name}
						value={value}
						onBlur={onBlur}
						onChange={onChange}
						placeholder={placeholder}
						className={styles.inputBorder}
					/>
				</div>
				{error && touched && <p>{error}</p>}
			</label>
		</div>
	);
};

export default memo(TextareaInput);
