import React, { memo } from "react"
import Courses from "./student/courses"
import Home from "./student/home"
import { Redirect, Router } from "@reach/router"
import PrivateRouter from "../components/router/PrivateRouter"

const Student = () => {
    return (
        <Router>
            <Redirect noThrow from="/student" to="/student/home/" exact />
            <PrivateRouter path="/student/home/" component={Home} />
            <PrivateRouter path="/student/courses/" component={Courses} />
        </Router>
    )
}

export default memo(Student);
