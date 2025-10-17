import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ loggedIn }) => {

  console.log(loggedIn, "loggedIn")
  // If logged in, show nested (protected) routes
  // Else redirect to login page
  return loggedIn ? <Outlet /> : <Navigate to="/user-login" replace />;
};

export default PrivateRoute;
