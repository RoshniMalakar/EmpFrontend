import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../Style/CompanyLogin.css";
function CompanyLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = async (e) => {
    e.preventDefault();
    const response = await axios.post(
      "https://empbackend-iriy.onrender.com/api/companylogin",
      { email, password },
    );
    if (response.status === 201) {
      navigate("/employee");
    } else {
      alert("Something wrong");
    }
  };
  return (
    <div className="company-login">
      <form action="" onSubmit={login}>
        <h2>Welcome Back!</h2>
        <h3>Login to your account</h3>
        <input type="text" required placeholder="Enter Email" />
        <input type="password" placeholder="Enter password" required />
        <p>
          <small>Don't have an account?</small>
          <b>
            <Link to="/">Signup</Link>
          </b>
        </p>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default CompanyLogin;
