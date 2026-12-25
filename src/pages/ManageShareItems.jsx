import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";
function ManageShareItems(){

  const [items, setItems] = useState([]);

  const fetchItems = async () => {
  try {
    const response = await axios.get(`${API_URL}/share-items`);
    setItems(response.data);
  } catch (error) {
    console.error("Error fetching share items:", error);
  }
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this item?"
  );

  if (confirmDelete) {
    try {
      await axios.delete(`${API_URL}/share-items/${id}`);
      alert("Item deleted successfully!");
      fetchItems();
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item!");
    }
  }
  };

  useEffect(() => {
  fetchItems();
  }, []);

  return (
    <div className="manage-share-page">

      <div className="manage-share-heading">
        <h1>Manage Share Items 📦</h1>
        <p>View and manage all items shared by users.</p>
      </div>

      <div className="share-count-card">
        <h3>Total Shared Items</h3>
        <h2>{items.length}</h2>
      </div>

      <div className="share-items-container">

        {items.length === 0 ? (
          <p className="no-share-items">
            No shared items available yet.
          </p>
        ) : (
          <div className="share-items-table-wrapper">
            <table className="share-items-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Image</th>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Condition</th>
                  <th>Availability</th>
                  <th>Location</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>

                    <td>
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.itemName}
                          className="admin-item-image"
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>

                    <td>{item.itemName}</td>
                    <td>{item.category}</td>
                    <td>{item.condition}</td>
                    <td>{item.availability}</td>
                    <td>{item.location}</td>

                    <td>
                      <button
                        className="delete-share-btn"
                        onClick={() => handleDelete(item.id)}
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
export default ManageShareItems;