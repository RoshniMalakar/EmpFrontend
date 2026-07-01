import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import "../Style/Employee.css";

function Employee() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState([]);
  useEffect(() => {
    fetchEmp();
  }, []);
  const fetchEmp = async () => {
    try {
      const response = await axios.get(
        "https://empbackend-iriy.onrender.com/api/getemp",
      );
      setEmployee(response.data.employee);
    } catch (error) {
      console.log(error.message);
    }
  };
  const [search, setSearch] = useState("");
  const searchitem = employee.filter((emp) => {
    return (
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toString().includes(search) ||
      emp.department.toLowerCase().includes(search.toLowerCase())
    );
  });

  const pdfRef = useRef();
  const downloadPDF = () => {
    const input = pdfRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("document.pdf");
    });
  };

  return (
    <div className="employee">
      <div className="head">
        <div className="search">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            placeholder="Search by name or id"
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            name="department"
            id=""
            onChange={(e) => setSearch(e.target.value)}
          >
            <option className="option" value="all">
              Select depatment
            </option>
            <option value="IT">IT</option>
            <option value="Finance">Finance</option>
            <option value="Management">Management</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Sales">Sales</option>
            <option value="Operations">Operations</option>
            <option value="Research & Development">
              Research & Development
            </option>
            <option value="Administration">Administration</option>
            <option value="Security">Security</option>
          </select>
        </div>
        <p className="add" onClick={() => navigate("/addemployee")}>
          + Add Employee
        </p>
      </div>
      <div className="download">
        <button onClick={downloadPDF}>
          <i className="fa-solid fa-download"></i> Download As PDF
        </button>
      </div>
      <div className="detail" ref={pdfRef}>
        <h2>Employee List</h2>
        <table cellSpacing={0}>
          <thead>
            <tr>
              <th>Sno</th>
              <th>id</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Address</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {searchitem.map((emp, index) => {
              return (
                <tr key={emp.id}>
                  <td>{index + 1}.</td>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{emp.salary}/-</td>
                  <td>{emp.address}</td>
                  <td onClick={() => navigate("/showemp")}>
                    <button className="update">Update</button>
                  </td>
                  <td>
                    <button className="delete">Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employee;
