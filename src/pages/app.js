import React, { memo } from 'react';
import { Redirect, Router } from '@reach/router';
import Login from './login';
import Register from './register';
import Home from './home';
import PrivateRouter from '../components/router/PrivateRouter';

const App = () => {
    return (
        <Router>
            <Redirect noThrow from="/" to="/home" exact />
            <Login path="/login" />
            <Register path="/register" />
            <PrivateRouter path="/home" component={Home} />
        </Router>
    )
};

export default memo(App);
