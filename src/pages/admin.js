import { Redirect, Router } from "@reach/router";
import React, { memo } from "react"
import PrivateRouter from "../components/router/PrivateRouter";
import Dashboard from "./admin/dashboard";
import publication from "./admin/teacher/publication";
import publicationList from './admin/teacher/publicationList';
import * as TeacherList from './admin/teacher/list';

import course from './admin/student/course';
import * as StudentList from './admin/student/list';

const Admin = () => {
    return (
        <Router>
            <Redirect noThrow from="/admin" to="/admin/dashboard" exact />

            <PrivateRouter path="/admin/dashboard" component={Dashboard} />
            <PrivateRouter path="/admin/teacher/publication" component={publication} />
            <PrivateRouter path="/admin/teacher/publicationList" component={publicationList} />
            <PrivateRouter path="/admin/teacher/list" component={TeacherList.List} />

            <PrivateRouter path="/admin/student/course" component={course} />
            <PrivateRouter path="/admin/student/list" component={StudentList.List} />
        </Router>
    )
}

export default memo(Admin);
