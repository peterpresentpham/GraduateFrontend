import React, { memo } from 'react';
import { Redirect, Router } from '@reach/router';
import Login from './app/login';
import Wrapper from '../components/shared/Wrapper';
import Register from './app/register';
import Home from './app/home';

const App = () => {
    return (
        <Wrapper>
            <Router>
                <Redirect noThrow from="/" to="/app/home" exact />
                <Login path="/app/login" />
                <Register path="/app/register" />
                <Home path="/app/home" />
            </Router>
        </Wrapper>
    )
};

export default memo(App);
