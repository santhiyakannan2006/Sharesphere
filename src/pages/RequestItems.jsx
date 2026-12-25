import axios from "axios";
import React, { useState, useEffect } from "react";
import RequestDetails from "./RequestDetails";

function RequestItems() {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [reason, setReason] = useState("");
  const [location, setLocation] = useState("");
  const [urgency, setUrgency] = useState("");

  const [requests, setRequests] = useState([]);
  const API_URL = "http://127.0.0.1:8000";

  React.useEffect(() => {
  fetchRequests();
}, []);

const fetchRequests = async () => {
  try {
    const response = await axios.get(`${API_URL}/request-items`);
    setRequests(response.data);
  } catch (error) {
    console.error("Error loading requests:", error);
  }
};

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [currentScreen, setCurrentScreen] = useState("home");

  // Submit Request
   const handleSubmit = async (e) => {
  e.preventDefault();

  const newRequest = {
    itemName,
    category,
    urgency,
    reason,
    location,
    user_id: Number(localStorage.getItem("sharesphere-user-id"))
  };

  try {
    const response = await axios.post(
      `${API_URL}/request-items`,
      newRequest
    );

    alert("Request added successfully!");

    setRequests((prevRequests) => [
      { ...newRequest, id: response.data.id },
    ...prevRequests
    ]);

    setItemName("");
    setCategory("");
    setUrgency("");
    setReason("");
    setLocation("");

    e.target.reset();
    setCurrentScreen("view");

  } catch (error) {
    console.error("Error adding request:", error);
    alert("Failed to submit request");
  }
};

  // Offer Help
  const handleOfferHelp = () => {
    window.alert("Thank you for offering help! 💚");
  };

  // Request Details Screen
  if (selectedRequest) {
    return (
      <RequestDetails
        request={selectedRequest}
        onBack={() => setSelectedRequest(null)}
      />
    );
  }

  return (
    <div className="request-page">

      {/* Main Home Screen */}
      {currentScreen === "home" && (
        <div className="request-home">

          <div className="request-heading">
            <h1>Request Items 📩</h1>
            <p>Ask your community for something you need!</p>
          </div>

          <div className="request-home-buttons">

            <div className="request-home-card">
              <span>➕</span>
              <h2>Create Request</h2>
              <p>
                Submit a new request and let your community
                know what you need.
              </p>

              <button
                onClick={() => setCurrentScreen("create")}
              >
                Create Request →
              </button>
            </div>

            <div className="request-home-card">
              <span>📩</span>
              <h2>View Requests</h2>
              <p>
                View all the item requests submitted by
                community members.
              </p>

              <button
                onClick={() => setCurrentScreen("view")}
              >
                View Requests →
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Create Request Screen */}
      {currentScreen === "create" && (
        <>
          <button
            className="request-back-btn"
            onClick={() => setCurrentScreen("home")}
          >
            ← Back
          </button>

          <div className="request-heading">
            <h1>Create Request 📩</h1>
            <p>Tell your community what you need!</p>
          </div>

          <div className="request-form">

            <h2>Request Details</h2>

            <form onSubmit={handleSubmit}>

              <label>Item Name</label>
              <input
                type="text"
                placeholder="What do you need?"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                required
              />

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                <option>Books</option>
                <option>Clothes</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Others</option>
              </select>

              <label>Urgency</label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                required
              >
                <option value="">Select Urgency</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label>Reason for Request</label>
              <textarea
                placeholder="Why do you need this item?"
                rows="4"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />

              <label>Location</label>
              <input
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />

              <button type="submit">
                Submit Request 💚
              </button>

            </form>
          </div>
        </>
      )}

      {/* View Requests Screen */}
      {currentScreen === "view" && (
        <div className="requested-items">

          <button
            className="request-back-btn"
            onClick={() => setCurrentScreen("home")}
          >
            ← Back
          </button>

          <div className="request-heading">
            <h1>Recently Requested Items 📩</h1>
            <p>Explore the requests from your community.</p>
          </div>

          <button
            className="create-new-request-btn"
            onClick={() => setCurrentScreen("create")}
          >
            + Create New Request
          </button>

          <div className="requested-items-grid">

            {requests.length === 0 ? (
              <div className="no-request-items">
                <h3>📩 No Requests Yet!</h3>
                <p>Create your first request and connect with your community.</p>
              </div>
            ) : (
              requests.map((request) => (
                <div className="request-card" key={request.id}>

                  <h3>{request.itemName}</h3>

                  <p>Category: {request.category}</p>
                  <p>Urgency: {request.urgency}</p>
                  <p>Reason: {request.reason}</p>
                  <p>Location: {request.location}</p>

                  <div className="request-buttons">

                    <button
                      onClick={() => setSelectedRequest(request)}
                    >
                      View Details
                    </button>

                    <button onClick={handleOfferHelp}>
                      Offer Help
                    </button>

                  </div>

                </div>
              ))
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default RequestItems;