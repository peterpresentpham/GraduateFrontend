import React, { memo } from 'react';
import { Helmet } from 'react-helmet';
import { APP_NAME, FRONTEND_ROOT_URL } from '../../constants/Common';

const CustomHelmet = ({ title }) => {
    return (
        <Helmet>
            <title>
                {title ? `${title} | ${APP_NAME}` : `${APP_NAME}`}
            </title>
            <link rel="canonical" href={`${FRONTEND_ROOT_URL}`} />
        </Helmet>
    )
}

export default memo(CustomHelmet);
