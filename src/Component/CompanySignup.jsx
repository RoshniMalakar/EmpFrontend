import React from "react";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../Style/CompanySignup.css";

function CompanySignup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = async (e) => {
    e.preventDefault();
    const response = await axios.post(
      "https://empbackend-iriy.onrender.com/api/companysignup",
      { name, email, password },
    );
    if (response.status === 201) {
      navigate("/employee");
    } else {
      alert("Something wrong");
    }
  };
  return (
    <div className="company-signup">
      <form action="" onSubmit={login}>
        <h2>Welcome!</h2>
        <h3>Create your Account</h3>
        <input type="text" placeholder="Enter your name" required />
        <input type="email" placeholder="Enter your Email" required />
        <input type="password" placeholder="Enter Password" />
        <p>
          <small>
            Already have an account?{" "}
            <b>
              <Link to="/login">Login</Link>
            </b>
          </small>
        </p>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default CompanySignup;
