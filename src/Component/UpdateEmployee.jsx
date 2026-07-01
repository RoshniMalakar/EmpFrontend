import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../Style/UpdateEmployee.css";

function UpdateEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    password: "",
    email: "",
    phone: "",
    department: "",
    address: "",
    salary: "",
    joiningDate: "",
  });

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(
        `https://empbackend-iriy.onrender.com/api/getemp/${id}`,
      );
      setEmployee(response.data.employee);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  const updateEmployee = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:9000/api/update/${id}`,
        employee,
      );
      alert("Employee Updated Successfully");
      navigate("/employee");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="update-page">
      <form onSubmit={updateEmployee}>
        <h2>Update Information</h2>
        <label htmlFor="">ID:</label>
        <input
          type="number"
          placeholder="Employee ID"
          value={employee.id}
          onChange={(e) => setEmployee({ ...employee, id: e.target.value })}
        />
        <label htmlFor="">Name</label>
        <input
          type="text"
          placeholder="Name"
          value={employee.name}
          onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
        />
        <label htmlFor="">Email:</label>
        <input
          type="email"
          placeholder="Email"
          value={employee.email}
          onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
        />
        <label htmlFor="">Phone no.:</label>
        <input
          type="text"
          placeholder="Phone"
          value={employee.phone}
          onChange={(e) => setEmployee({ ...employee, phone: e.target.value })}
        />
        <label htmlFor="">Department:</label>
        <select
          value={employee.department}
          onChange={(e) =>
            setEmployee({ ...employee, department: e.target.value })
          }
        >
          <option value="">Choose Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="Operations">Operations</option>
        </select>
        <label htmlFor="">Address:</label>
        <input
          type="text"
          placeholder="Address"
          value={employee.address}
          onChange={(e) =>
            setEmployee({ ...employee, address: e.target.value })
          }
        />
        <label htmlFor="">Salary:</label>
        <input
          type="number"
          placeholder="Salary"
          value={employee.salary}
          onChange={(e) => setEmployee({ ...employee, salary: e.target.value })}
        />
        <label
          htmlFor="
"
        >
          Joining Date:
        </label>
        <input
          type="date"
          value={employee.joiningDate ? employee.joiningDate.slice(0, 10) : ""}
          onChange={(e) =>
            setEmployee({ ...employee, joiningDate: e.target.value })
          }
        />

        <button type="submit" className="update">
          Update Employee
        </button>
        <button
          type="button"
          className="password"
          onClick={() => navigate(`/change-password/${employee.id}`)}
        >
          Change Password
        </button>
      </form>
    </div>
  );
}

export default UpdateEmployee;
