import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Style/Addemp.css";
function Addemp() {
  const [id, setID] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [address, setAddress] = useState("");
  const [salary, setSalary] = useState("");
  const [joiningDate, setjoiningDate] = useState("");
  const Navigate = useNavigate();
  const add = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://empbackend-iriy.onrender.com//api/addemp",
        {
          id,
          name,
          password,
          email,
          phone,
          department,
          address,
          salary,
          joiningDate,
        },
      );
      console.log(response.data);
      if (response.data.success) {
        Navigate("/employee");
      } else {
        alert("ID already exist");
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="add-student">
      <form action="" onSubmit={add}>
        <h2>Add Student</h2>
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          id="id"
          placeholder="Enter ID"
          value={id}
          onChange={(e) => setID(Number(e.target.value))}
          required
        />
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="phone">Phone no.:</label>
        <input
          type="tel"
          id="phone"
          placeholder="Enter Phoneno"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          maxLength={10}
        />
        <label htmlFor="address">Address:</label>
        <input
          type="text"
          id="address"
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <label htmlFor="department">Department:</label>
        <select
          name="department"
          id="department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        >
          <option value="">Choose department</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
          <option value="Management">Management</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Sales">Sales</option>
          <option value="Operations">Operations</option>
          <option value="Research & Development">Research & Development</option>
          <option value="Administration">Administration</option>
          <option value="Security">Security</option>
        </select>
        <label htmlFor="joiningDate">Joining Date:</label>
        <input
          type="date"
          id="joiningDate"
          placeholder="Enter Joining date"
          value={joiningDate}
          onChange={(e) => setjoiningDate(e.target.value)}
          required
        />
        <label htmlFor="salary">Salary:</label>
        <input
          type="text"
          id="salary"
          placeholder="Enter salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default Addemp;
