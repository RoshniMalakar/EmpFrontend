import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const Login = (e) => {
    e.preventDefault();

    if (userName == "Admin" && password == "12345") {
      localStorage.setItem("Admin Token", "abcd123");
      navigate("/admin");
    } else {
      alert("Invalid UserName And Password");
    }
  };
  return (
    <div>
      <form action="" onSubmit={Login}>
        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setUserName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdminLogin;
