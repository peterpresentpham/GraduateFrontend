import React, { memo } from "react"
import StudentCourses from "./student/courses"
import StudentHome from "./student/home"
import { Redirect, Router } from "@reach/router"
import PrivateRouter from "../components/router/PrivateRouter"
import TeacherAnnouncements from "./teacher/announcements"
import TeacherHome from './teacher/home'
import TeacherPublication from "./teacher/publication"
import TeacherCourses from "./teacher/courses"
import TeacherEvaluate from './teacher/evaluate'

import AdminDashboard from "./admin/dashboard";
import AdminPublication from "./admin/teacher/publication";
import AdminPublicationList from './admin/teacher/publication-list';
import AdminTeacherList from './admin/teacher/list';
import evaluate from "./admin/teacher/evaluate"

import AdminCourse from './admin/student/course';
import AdminStudentList from './admin/student/list';

const User = () => {
    return (
        <Router>
            <Redirect noThrow from="/" to="/login" />
            <Redirect noThrow from="/student" to="/student/home/" exact />
            <PrivateRouter path="/student/home/" component={StudentHome} />
            <PrivateRouter path="/student/courses/" component={StudentCourses} />

            <Redirect noThrow from="/teacher" to="/teacher/home" exact />
            <PrivateRouter path="/teacher/home" component={TeacherHome} />
            <PrivateRouter path="/teacher/courses" component={TeacherCourses} />
            <PrivateRouter path="/teacher/publication" component={TeacherPublication} />
            <PrivateRouter path="/teacher/announcements" component={TeacherAnnouncements} />
            <PrivateRouter path="/teacher/evaluate" component={TeacherEvaluate} />

            <Redirect noThrow from="/admin" to="/admin/dashboard" exact />

            <PrivateRouter path="/admin/dashboard" component={AdminDashboard} />
            <PrivateRouter path="/admin/teacher/publication" component={AdminPublication} />
            <PrivateRouter path="/admin/teacher/publication-list" component={AdminPublicationList} />
            <PrivateRouter path="/admin/teacher/list" component={AdminTeacherList} />
            <PrivateRouter path="/admin/teacher/evaluate" component={evaluate} />

            <PrivateRouter path="/admin/student/course" component={AdminCourse} />
            <PrivateRouter path="/admin/student/list" component={AdminStudentList} />
        </Router>
    )
}

export default memo(User);
