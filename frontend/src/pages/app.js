import React, { memo } from 'react';
import { Router } from '@reach/router';
import Login from './app/Login';
import Wrapper from '../components/shared/Wrapper';
import Register from './app/Register';

const App = () => {
    return (
        <Wrapper>
            <Router>
                <Login path="/app/Login" />
                <Register path="/app/Register" />
            </Router>
        </Wrapper>
    )
};

export default memo(App);
