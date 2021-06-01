import React, { memo } from 'react';
import { Helmet } from 'react-helmet';
import { APP_NAME, BASE_URL } from '../../constants/Common';

const CustomHelmet = ({ title }) => {
    return (
        <Helmet>
            <title>
                {title ? `${title} | ${APP_NAME}` : `${APP_NAME}`}
            </title>
            <link rel="canonical" href={`${BASE_URL.FRONTEND_ROOT_URL}`} />
        </Helmet>
    )
}

export default memo(CustomHelmet);
