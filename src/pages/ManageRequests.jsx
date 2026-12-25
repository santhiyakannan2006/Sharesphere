import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function ManageRequests() {
  const [requests, setRequests] = useState([]);

  // GET - Fetch all requests from database
  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/request-items`
      );
      setRequests(response.data);
     } catch (error) {
        console.error("Delete Error:", error.response?.data || error);
        alert(
          error.response?.data?.detail || "Failed to delete request!"
      );
    }
  }
  useEffect(() => {
    fetchRequests();
  }, []);

  // DELETE - Delete request from database
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this request?"
    );

    if (confirmDelete) {
      try {
        await axios.delete(
          `${API_URL}/request-items/${id}`
        );

        alert("Request deleted successfully!");
        fetchRequests();
      } catch (error) {
        console.error("Error deleting request:", error);
        alert("Failed to delete request!");
      }
    }
  };

  return (
    <div className="manage-requests-page">

      <div className="manage-requests-heading">
        <h1>Manage Requests 📩</h1>
        <p>View and manage all item requests submitted by users.</p>
      </div>

      <div className="request-count-card">
        <h3>Total Requests</h3>
        <h2>{requests.length}</h2>
      </div>

      <div className="requests-table-container">

        {requests.length === 0 ? (
          <p className="no-requests">
            No requests available yet.
          </p>
        ) : (
          <div className="requests-table-wrapper">
            <table className="requests-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Urgency</th>
                  <th>Reason</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request, index) => (
                  <tr key={request.id}>
                    <td>{index + 1}</td>
                    <td>{request.itemName}</td>
                    <td>{request.category}</td>
                    <td>{request.urgency}</td>
                    <td>{request.reason}</td>
                    <td>{request.location}</td>
                    <td>
                      <button
                        className="delete-request-btn"
                        onClick={() => handleDelete(request.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default ManageRequests;