import { navigate } from 'gatsby';
import React, { memo } from 'react';
import { JWT } from '../../constants/Common';
import { GetItem } from '../../Storages/ClientStorage';

const PrivateRoute = ({ component: Component, ...props }) => {
    if (!GetItem(JWT, 'local')) {
        navigate('/');
        return null;
    }

    return <Component user={user} {...props} />;
};

export default memo(PrivateRoute);
