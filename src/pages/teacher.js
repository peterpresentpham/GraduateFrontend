import React, { memo } from "react"
import Home from './teacher/home'
import Publication from "./teacher/publication"
import Courses from "./teacher/courses"
import { Redirect, Router } from "@reach/router"
import PrivateRouter from "../components/router/PrivateRouter"

const Teacher = () => {
    return (
        <Router>
            <Redirect noThrow from="/teacher" to="/teacher/home" exact />
            <PrivateRouter path="/teacher/home" component={Home} />
            <PrivateRouter path="/teacher/Courses/" component={Courses} />
            <PrivateRouter path="/teacher/Publication/" component={Publication} />
        </Router>
    )
}

export default memo(Teacher);
