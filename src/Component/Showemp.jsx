import React, { useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../Style/Showemp.css'
function Showemp() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState([]);
  const Navigate = useNavigate();
  const login = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://empbackend-iriy.onrender.com/api/login",
        {
          id,
          password,
        },
      );
      localStorage.setItem("token", response.data.token);
      setShow([response.data.user]);
    } catch (error) {
      if (id === "" || password === "") {
        alert("Enter id or password");
      } else {
        alert(error.response?.data?.message);
      }
    }
  };
  return (
    <div className="show-page">
      <form action="" onSubmit={login}>
        <p>Enter Details</p>
        <input
          type="text"
          placeholder="Enter Employee Id"
          value={id}
          onChange={(e) => setId(Number(e.target.value))}
        />
        <input
          type="password"
          name="Password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Show All Details</button>
      </form>
      <div className="one">
        <div className="two">
          {show.map((emp) => {
            return (
              <div key={emp.id}>
                <p>1. Employee ID: {emp.id}</p>
                <p>2. Name: {emp.name}</p>
                <p>3. Department: {emp.department}</p>
                <p>4. Email: {emp.email}</p>
                <p>5. Phone no: {emp.phone}</p>
                <p>6. Address: {emp.address}</p>
                <p>7. Salary: {emp.salary}/-</p>
                <p>8. Joining-Date: {emp.joiningDate}</p>
                <div className="btns">
                  <button onClick={() => Navigate(`/update/${emp.id}`)}>
                    Update
                  </button>
                  <button
                    onClick={() => {
                      (setShow([]), clearinput());
                    }}
                  >
                    Hide
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Showemp;
