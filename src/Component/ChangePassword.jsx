import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import '../Style/ChangePassword.css'

function ChangePassword() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("New Password and Confirm Password do not match");
      return;
    }

    try {
      const response = await axios.put(
        `https://empbackend-iriy.onrender.com/api/change-password/${id}`,
        {
          oldPassword,
          newPassword,
          confirmPassword,
        },
      );

      alert(response.data.message);
      navigate("/employee");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="password-page">
      <form onSubmit={handleSubmit}>
        <h2>Change Password</h2>

        <label htmlFor="">Old Password:</label>
        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />
        <label htmlFor="">New Password: </label>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <label htmlFor="">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button type="submit">Change Password</button>
      </form>
    </div>
  );
}

export default ChangePassword;
