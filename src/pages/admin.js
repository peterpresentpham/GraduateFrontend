import { Redirect, Router } from "@reach/router";
import React, { memo } from "react"
import PrivateRouter from "../components/router/PrivateRouter";
import publication from "./admin/teacher/publication";

const Admin = () => {
    return (
        <Router>
            <Redirect noThrow from="/admin" to="/admin/teacher/publication" exact />
            <PrivateRouter path="/admin/teacher/publication" component={publication} />
        </Router>
    )
}

export default memo(Admin);
