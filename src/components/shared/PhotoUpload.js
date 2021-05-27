import React, { memo, useContext, useRef } from 'react';
import { AiFillCamera } from 'react-icons/ai';
import cx from 'classnames';
import * as styles from './common.module.css';
import { handleKeyUp } from '../../utils';
import StorageContext from '../../contexts/StorageContext';

const PhotoUpload = ({ className }) => {
    const fileInputRef = useRef(null);
    const { uploadPhotograph } = useContext(StorageContext);

    const handleIconClick = () => {
        fileInputRef.current.click();
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        uploadPhotograph(file);
    };

    return (
        <div className={cx(className, "flex items-center")}>
            <div
                role="button"
                tabIndex="0"
                className={styles.circle}
                onClick={() => handleIconClick()}
                onKeyUp={(e) => handleKeyUp(e, handleIconClick)}
            >
                <AiFillCamera size="20px" className="text-gray-900 hover:text-blue-700" />
                <input
                    name="file"
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleImageUpload}
                />
            </div>
        </div>
    );
};

export default memo(PhotoUpload);
