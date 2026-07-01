import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Employee from "./Component/Employee";
import Navbar from "./Component/Navbar";
import Addemp from "./Component/Addemp";
import "./App.css";
import Showemp from "./Component/Showemp";
import UpdateEmployee from "./Component/UpdateEmployee";
import ChangePassword from "./Component/ChangePassword";
import AdminPanel from "./Component/AdminPanel";
import AdminLogin from "./Component/AdminLogin";
import ProtectedRoute from "./Component/ProtectedRoute";

function App() {
  const [theme, setTheme] = useState("light");
  const changetheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
    <div className={`app ${theme}`}>
      <Navbar changetheme={changetheme} />
      <Routes>
        <Route path="/" element={<Employee />} />
        <Route path="/addemployee" element={<Addemp />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route path="/showemp" element={<Showemp />} />
        <Route path="/update/:id" element={<UpdateEmployee />} />
        <Route path="/change-password/:id" element={<ChangePassword />} />
      </Routes>
    </div>
  );
}

export default App;
