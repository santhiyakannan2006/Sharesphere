import React from "react";

function ItemDetails({ item, onBack }) {
  if (!item) {
    return <h2>Item not found!</h2>;
  }

  return (
    <div className="item-details-page">

      <button className="item-back-btn" onClick={onBack}>
        ← Back to Shared Items
      </button>

      <div className="item-details-card">

        {item.image && (
          <div className="item-details-image">
            <img src={item.image} alt={item.itemName} />
          </div>
        )}

        <h1>{item.itemName}</h1>

        <div className="details-grid">

          <div>
            <h4>Category</h4>
            <p>{item.category}</p>
          </div>

          <div>
            <h4>Item Condition</h4>
            <p>{item.item_condition || item.condition}</p>
          </div>

          <div>
            <h4>Availability</h4>
            <p>{item.availability}</p>
          </div>

          <div>
            <h4>Location</h4>
            <p>{item.location}</p>
          </div>

          <div className="description-detail">
            <h4>Description</h4>
            <p>{item.description}</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ItemDetails;