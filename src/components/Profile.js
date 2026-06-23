import React, { useState } from "react";
import { getUser, logout } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "../styles/profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const storedUser = getUser();

  const [editMode, setEditMode] = useState(false);
  const [user, setUser] = useState(storedUser);

  if (!storedUser) {
    navigate("/login");
    return null;
  }

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("currentUser", JSON.stringify(user));

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.username === storedUser.username ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setEditMode(false);
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header-image"></div>
        <h2 className="profile-title">My Profile</h2>

        <div className="profile-field">
          <div className="profile-label">Username</div>
          {editMode ? (
            <input
              className="profile-input"
              name="username"
              value={user.username}
              onChange={handleChange}
            />
          ) : (
            <div className="profile-value">{user.username}</div>
          )}
        </div>

        <div className="profile-field">
          <div className="profile-label">Email</div>
          {editMode ? (
            <input
              className="profile-input"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
          ) : (
            <div className="profile-value">{user.email}</div>
          )}
        </div>

        {editMode ? (
          <button className="profile-button" onClick={handleSave}>
            Save Changes
          </button>
        ) : (
          <button
            className="profile-button"
            onClick={() => setEditMode(true)}
          >
            Edit Profile
          </button>
        )}

        <button
          className="profile-button logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;

