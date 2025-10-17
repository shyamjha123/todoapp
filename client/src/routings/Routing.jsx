import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Login from "../user/auth/Login";
import Dashboard from "../user/dashboard/Dashboard";
import Signup from "../user/auth/Signup";
import PrivateRoute from "./Privateroute";
import Addtodo from "../user/pages/Addtodo";
import Userregister from "../admin/pages/Userregister";
import Todolist from "../user/pages/Todolist";

const Routing = () => {
  const [loggedIn, setLoggedIn] = React.useState(!!localStorage.getItem("token"));

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    setLoggedIn(!!token);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/user-login" element={<Login setLoggedIn={setLoggedIn} />} />
        <Route path="/user-register" element={<Signup />} />

        {/* Private Routes */}
        <Route element={<PrivateRoute loggedIn={loggedIn} />}>
          <Route path="/user-Dashboard" element={<Dashboard />} />
        </Route>

        <Route element={<PrivateRoute loggedIn={loggedIn} />}>
          <Route path="/user-todo" element={<Addtodo />} />
        </Route>

        <Route element={<PrivateRoute loggedIn={loggedIn} />}>
          <Route path="/admin-register" element={<Userregister />} />
        </Route>
        
        <Route element={<PrivateRoute loggedIn={loggedIn} />}>
          <Route path="/user-todolist" element={<Todolist />} />
        </Route>
        

      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
