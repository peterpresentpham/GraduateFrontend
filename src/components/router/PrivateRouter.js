import { navigate } from 'gatsby';
import React, { memo } from 'react';
import { useUserSelector } from '../../contexts/UserContext';

const PrivateRoute = ({ component: Component, ...props }) => {
    const user = useUserSelector('user');
    const jwt = useUserSelector('jwt');

    if (!user) {
        navigate('/');
        return null;
    }

    return <Component user={user} {...props} />;
};

export default memo(PrivateRoute);
