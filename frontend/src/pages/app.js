import React, { memo } from 'react';
import { Router } from '@reach/router';
import Login from './app/login';
import Register from './app/register';
import Home from './app/home';
import PrivateRouter from '../components/router/PrivateRouter';

const App = () => {
    return (
        <Router>
            <Login path="/app/login" />
            <Register path="/app/register" />
            <PrivateRouter path="/app/home" component={Home} />
        </Router>
    )
};

export default memo(App);
