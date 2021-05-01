import { Tooltip } from '@material-ui/core';
import React, { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AiOutlineCheckCircle, AiOutlineCloseCircle, AiFillEdit, AiOutlineHistory } from 'react-icons/ai';
import { MdFiberNew, MdVisibility } from 'react-icons/md';
import { BsFillSkipEndFill } from 'react-icons/bs';
import { GrStatusGood } from 'react-icons/gr';
import { COMPLETE_ACCURACY, EDIT_PUBLICATION, EXIST_PUBLICATION, FAIL_ACCURACY, INACCURACY_PUBLICATION, LOADING_PUBLICATION, NEW_ACCURACY, NEW_PUBLICATION, OK_PUBLICATION, PENDING_PUBLICATION, RE_ACCURACY, SUCCESS_ACCURACY } from '../../../constants/Common';

const AccuracyPoint = ({ placement, className, status = OK_PUBLICATION }) => {
    const { t } = useTranslation();

    const [display, setDisplay] = useState({ 'color': 'green', 'title': t('user.teacher.publication.status.ok'), 'icon': <AiOutlineCheckCircle /> })

    useEffect(() => {
        if (status == OK_PUBLICATION) setDisplay({ 'color': 'green', 'title': t('user.teacher.publication.status.ok'), 'status': 'ok' })
        else if (status == NEW_PUBLICATION) setDisplay({ 'color': '#03befc', 'title': t('user.teacher.publication.status.new'), 'status': 'new' })
        else if (status == EDIT_PUBLICATION) setDisplay({ 'color': '#03befc', 'title': t('user.teacher.publication.status.edit'), 'status': 'edit' })
        else if (status == EXIST_PUBLICATION) setDisplay({ 'color': '#03befc', 'title': t('user.teacher.publication.status.exist'), 'status': 'exist' })
        else if (status == LOADING_PUBLICATION) setDisplay({ 'color': '#03befc', 'title': t('user.teacher.publication.status.loading'), 'status': 'loading' })
        else if (status == INACCURACY_PUBLICATION) setDisplay({ 'color': 'red', 'title': t('user.teacher.publication.status.inaccuracy'), 'status': 'inaccuracy' })
        else if (status == PENDING_PUBLICATION) setDisplay({ 'color': '#34eb37', 'title': t('user.teacher.publication.status.pending'), 'status': 'pending' })
        else if (status == NEW_ACCURACY) setDisplay({ 'color': 'green', 'title': t('user.admin.accuracy.status.new'), 'status': 'new_accuracy' })
        else if (status == SUCCESS_ACCURACY) setDisplay({ 'color': '#5ca832', 'title': t('user.admin.accuracy.status.success'), 'status': 'success_accuracy' })
        else if (status == FAIL_ACCURACY) setDisplay({ 'color': 'red', 'title': t('user.admin.accuracy.status.fail'), 'status': 'fail_accuracy' })
        else if (status == COMPLETE_ACCURACY) setDisplay({ 'color': 'green', 'title': t('user.admin.accuracy.status.complete'), 'status': 'complete_accuracy' })
        else if (status == RE_ACCURACY) setDisplay({ 'color': 'red', 'title': t('user.admin.accuracy.status.reaccuracy'), 'status': 're_accuracy' })
    }, [status])
    return (
        <Tooltip
            className={className}
            title={display['title']}
            placement={placement ? placement : 'top'}
            arrow>
            <div className={className} style={{ color: `${display['color']}`, marginLeft: "10px" }}>
                {display['status'] == 'ok' && <AiOutlineCheckCircle size="30px" />}
                {display['status'] == 'new' && <MdFiberNew size="30px" />}
                {display['status'] == 'edit' && <AiFillEdit size="30px" />}
                {display['status'] == 'exist' && <MdVisibility size="30px" />}
                {display['status'] == 'loading' && <AiOutlineHistory size="30px" />}
                {display['status'] == 'inaccuracy' && <AiOutlineCloseCircle size="30px" />}
                {display['status'] == 'pending' && <BsFillSkipEndFill size="30px" />}
                {display['status'] == 'new_accuracy' && <MdFiberNew size="30px" />}
                {display['status'] == 'success_accuracy' && <GrStatusGood size="30px" />}
                {display['status'] == 'fail_accuracy' && <AiOutlineCloseCircle size="30px" />}
                {display['status'] == 'complete_accuracy' && <GrStatusGood size="30px" />}
                {display['status'] == 're_accuracy' && <AiOutlineHistory size="30px" />}
            </div>
        </Tooltip>
    )
}

export default memo(AccuracyPoint);
