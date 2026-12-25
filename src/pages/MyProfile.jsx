import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function MyProfile() {
  const savedUser = JSON.parse(
    localStorage.getItem("sharesphere-user") || "{}"
  );

  const [name, setName] = useState(savedUser.name || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [location, setLocation] = useState(savedUser.location || "");
  const [isEditing, setIsEditing] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [originalProfile, setOriginalProfile] = useState(savedUser);

  const sharedItems = JSON.parse(
    localStorage.getItem("sharedItems") || "[]"
  );

  const requestedItems = JSON.parse(
    localStorage.getItem("requestedItems") || "[]"
  );

  // GET PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userId = Number(
          localStorage.getItem("sharesphere-user-id")
        );

        if (!userId) {
          console.error("User ID not found");
          return;
        }

        const response = await axios.get(
          `${API_URL}/users/${userId}`
        );

        const user = response.data;

        setName(user.name || "");
        setEmail(user.email || "");
        setLocation(user.location || "");
        setOriginalProfile(user);

        localStorage.setItem(
          "sharesphere-user",
          JSON.stringify(user)
        );

      } catch (error) {
        console.error(
          "Error fetching profile:",
          error.response?.data || error.message
        );
      }
    };

    fetchProfile();
  }, []);

  // PUT UPDATE PROFILE
  const handleSave = async () => {
    try {
      const userId = Number(
        localStorage.getItem("sharesphere-user-id")
      );

      if (!userId) {
        alert("User ID not found. Please login again.");
        return;
      }

      const response = await axios.put(
        `${API_URL}/users/${userId}`,
        {
          name,
          location
        }
      );

      const updatedUser = {
        ...originalProfile,
        name,
        email,
        location
      };

      localStorage.setItem(
        "sharesphere-user",
        JSON.stringify(updatedUser)
      );

      setOriginalProfile(updatedUser);
      setIsEditing(false);

      alert("Profile Updated Successfully! 💚");

    } catch (error) {
      console.error(
        "Error updating profile:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.detail ||
        "Failed to update profile!"
      );
    }
  };

  const handleChangePassword = async () => {
  if (!oldPassword || !newPassword || !confirmPassword) {
    alert("Please fill all password fields");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("New Password and Confirm Password do not match");
    return;
  }

  if (newPassword.length < 8) {
    alert("New password must contain at least 8 characters");
    return;
  }

  try {
    const userId = Number(
      localStorage.getItem("sharesphere-user-id")
    );

    await axios.put(`${API_URL}/change-password`, {
      user_id: userId,
      old_password: oldPassword,
      new_password: newPassword
    });

    alert("Password Changed Successfully! 💚");

    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");

  } catch (error) {
    alert(
      error.response?.data?.detail ||
      "Password change failed"
    );
  }
  };

  const handleCancel = () => {
    setName(originalProfile.name || "");
    setEmail(originalProfile.email || "");
    setLocation(originalProfile.location || "");
    setIsEditing(false);
  };

  return (
    <div className="my-profile-page">

      <div className="profile-banner">
        <span>🌐 ShareSphere Community</span>
        <h1>My Profile</h1>
        <p>Your space. Your identity. Your community.</p>
      </div>

      <div className="profile-card">

        <div className="profile-avatar">
          👤
        </div>

        <h2>{name || "Your Name"}</h2>
        <p className="profile-email">{email}</p>

        <div className="profile-badge">
          🌱 Community Member
        </div>

        <div className="profile-details">

          <div className="profile-detail">
            <span>👤 Full Name</span>

            {isEditing ? (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            ) : (
              <p>{name || "Not Added"}</p>
            )}
          </div>

          <div className="profile-detail">
            <span>📧 Email Address</span>
            <p>{email || "Not Added"}</p>
          </div>

          <div className="profile-detail">
            <span>📍 Location</span>

            {isEditing ? (
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your location"
              />
            ) : (
              <p>{location || "Not Added"}</p>
            )}
          </div>

        </div>

        <div className="profile-activity">

          <div>
            <h2>{sharedItems.length}</h2>
            <p>Items Shared 📦</p>
          </div>

          <div>
            <h2>{requestedItems.length}</h2>
            <p>Requests Made 📩</p>
          </div>

        </div>

  <div className="password-section">
  <h2>🔐 Change Password</h2>

  <input
    type="password"
    placeholder="Enter Old Password"
    value={oldPassword}
    onChange={(e) => setOldPassword(e.target.value)}
  />

  <input
    type="password"
    placeholder="Enter New Password"
    value={newPassword}
    onChange={(e) => setNewPassword(e.target.value)}
  />

  <input
    type="password"
    placeholder="Confirm New Password"
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
  />

  <button onClick={handleChangePassword}>
    🔒 Change Password
  </button>
  </div>

        <div className="profile-actions">

          {isEditing ? (
            <>
              <button onClick={handleSave}>
                Save Changes ✓
              </button>

              <button onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}

        </div>

      </div>

      <p className="profile-footer">
        Share More • Care More • Grow Together 💚
      </p>

    </div>
  );
}

export default MyProfile;