import React, { memo } from 'react';
import { Router } from '@reach/router';
import Login from './app/Login';
import Wrapper from '../components/shared/Wrapper';

const App = () => {
    return (
        <Wrapper>
            <Router>
                <Login path="/login" />
            </Router>
        </Wrapper>
    )
};

export default memo(App);
