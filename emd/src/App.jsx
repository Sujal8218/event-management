import React, { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from "react-router-dom"
import Login from './components/Login'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'

const App = () => {

   const [role, setRole] = useState(null);

  const navigate = useNavigate();

  const loginHandler = (email, password) => {

    if (email === "admin@1.com" && password === "123") {
      setRole("admin");
      navigate("/admin");
    } else {
      setRole("user");
      navigate("/user");
    }
  };

  return (
  <Routes>

      <Route
        path="/login"
        element={<Login onLogin={loginHandler} />}
      />

      <Route
        path="/admin"
        element={
          role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/user"
        element={
          role === "user" ? (
            <UserDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  )
}

export default App
