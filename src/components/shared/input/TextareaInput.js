import React, { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import * as styles from './Input.module.css'

const TextareaInput = ({ name, label, error, value, onBlur, touched, onChange, className, isRequired, placeholder, row = 4 }) => {
	const { t } = useTranslation();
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
							({t('shared.forms.required')})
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
