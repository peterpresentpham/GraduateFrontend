import { Redirect, Router } from "@reach/router";
import React, { memo } from "react"
import PrivateRouter from "../components/router/PrivateRouter";
import Dashboard from "./admin/dashboard";
import publication from "./admin/teacher/publication";

const Admin = () => {
    return (
        <Router>
            <Redirect noThrow from="/admin" to="/admin/dashboard" exact />
            <PrivateRouter path="/admin/dashboard" component={Dashboard} />
            <PrivateRouter path="/admin/teacher/publication" component={publication} />
        </Router>
    )
}

export default memo(Admin);
