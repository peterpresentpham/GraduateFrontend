import { Tooltip } from '@material-ui/core';
import React, { memo } from 'react';
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from 'react-icons/ai';

const AccuracyPoint = ({ title, placement, className, isAccuracy = true }) => {
    return isAccuracy ?
        <Tooltip
            className={className}
            title={title ? title : 'accuracy'}
            placement={placement ? placement : 'top'}
            arrow>
            <div className={className} style={{ color: "green", marginLeft: "10px" }}>
                <AiOutlineCheckCircle size="30px" />
            </div>
        </Tooltip> :
        <Tooltip
            className={className}
            title={title ? title : 'inaccuracy'}
            placement={placement ? placement : 'top'}
            arrow>
            <div className={className} style={{ color: "red", marginLeft: "10px" }}>
                <AiOutlineCloseCircle size="30px" />
            </div>
        </Tooltip>
}

export default memo(AccuracyPoint);
