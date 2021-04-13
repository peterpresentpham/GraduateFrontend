import React, { memo } from 'react';
import { Router } from '@reach/router';
import Login from './app/Login';
import Wrapper from '../components/shared/Wrapper';
import Register from './app/Register';
import Home from './app/Home';

const App = () => {
    return (
        <Wrapper>
            <Router>
                <Login path="/app/Login" />
                <Register path="/app/Register" />
                <Home path="/app/Home" />
            </Router>
        </Wrapper>
    )
};

export default memo(App);
