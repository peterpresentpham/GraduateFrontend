import React, { memo } from "react"
import Detail from './teacher/Detail'
import Publication from "./teacher/Publication"
import Courses from "./teacher/Courses"
import { Redirect, Router } from "@reach/router"
import PrivateRouter from "../components/router/PrivateRouter"

const Teacher = () => {
    return (
        <Router>
            <Redirect noThrow from="/teacher" to="/teacher/Detail/" exact />
            <PrivateRouter path="/teacher/Detail/" component={Detail} />
            <PrivateRouter path="/teacher/Courses/" component={Courses} />
            <PrivateRouter path="/teacher/Publication/" component={Publication} />
        </Router>
    )
}

export default memo(Teacher);
