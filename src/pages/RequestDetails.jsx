import React from "react";

function RequestDetails({ request, onBack }) {

  if (!request) {
    return <h2>Request not found!</h2>;
  }

  return (
    <div className="request-details-page">

      <button onClick={onBack}>
        ← Back to Requests
      </button>

      <div className="request-details-card">

        <h1>{request.itemName}</h1>

        <div className="request-details-grid">

          <div>
            <h4>Category</h4>
            <p>{request.category}</p>
          </div>

          <div>
            <h4>Urgency</h4>
            <p>{request.urgency}</p>
          </div>

          <div>
            <h4>Reason for Request</h4>
            <p>{request.reason}</p>
          </div>

          <div>
            <h4>Location</h4>
            <p>{request.location}</p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default RequestDetails;