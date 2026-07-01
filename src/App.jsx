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
import CompanySignup from "./Component/CompanySignup";
import { useLocation } from "react-router-dom";
import CompanyLogin from "./Component/CompanyLogin";

function App() {
  const [theme, setTheme] = useState("light");
  const changetheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  const location = useLocation();
  return (
    <div className={`app ${theme}`}>
      {location.pathname !== "/" && location.pathname !== "/login" && (
        <Navbar changetheme={changetheme} />
      )}
      <Routes>
        <Route path="/" element={<CompanySignup />} />
        <Route path="/login" element={<CompanyLogin />} />
        <Route path="/employee" element={<Employee />} />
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
