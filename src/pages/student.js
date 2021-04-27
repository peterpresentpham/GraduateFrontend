import React, { memo } from "react"
import Courses from "./student/Courses"
import Detail from "./student/Detail"
import { Redirect, Router } from "@reach/router"
import PrivateRouter from "../components/router/PrivateRouter"

const Student = () => {
    return (
        <Router>
            <Redirect noThrow from="/student" to="/student/Detail/" exact />
            <PrivateRouter path="/student/Detail/" component={Detail} />
            <PrivateRouter path="/student/Courses/" component={Courses} />
        </Router>
    )
}

export default memo(Student);
