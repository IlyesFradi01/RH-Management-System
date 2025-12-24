import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
    const auth = localStorage.getItem("admin");
    const bAdmin = localStorage.getItem("Badmin");
    // Allow access if either admin or Badmin is logged in
    return (auth || bAdmin) ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;