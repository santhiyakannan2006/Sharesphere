import React, { useEffect, useState } from "react";
import axios from "axios";

function ManageUsers() {
  const API_URL = "http://127.0.0.1:8000";

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data.users);
      console.log(response.data.users);

    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
  fetchUsers();
  }, []);

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (confirmDelete) {
    try {
      await axios.delete(`${API_URL}/users/${id}`);

      alert("User deleted successfully!");

      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user!");
    }
  }
};

const handleBlockToggle = async (user) => {
  const newStatus = !user.is_blocked;

  try {
    await axios.put(
      `${API_URL}/users/${user.id}/block`,
      { is_blocked: newStatus }
    );

    alert(newStatus ? "User blocked!" : "User unblocked!");

    fetchUsers();
  } catch (error) {
    console.error("Error updating user status:", error);
    alert("Failed to update user status!");
  }
};

  return (
    <div className="manage-users-page">
      <div className="manage-users-heading">
        <h1>Manage Users 👥</h1>
        <p>View and manage registered ShareSphere users.</p>
      </div>

      <div className="users-count">
        <h3>Total Registered Users</h3>
        <h2>{users.length}</h2>
      </div>

      <div className="users-table-container">
        {users.length === 0 ? (
          <p className="no-users">
            No users registered yet.
          </p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user.email}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      className="block-user-btn"
                      onClick={() => handleBlockToggle(user)}
                    >
                        {String(user.is_blocked) ==="1" ? "Unblock" : "Block"}
                    </button>

                    <button
                      className="delete-user-btn"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageUsers;