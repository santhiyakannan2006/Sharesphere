import React, { useState, useEffect } from "react";
import axios from "axios";
import ItemDetails from "./ItemDetails";

const API_URL = "http://127.0.0.1:8000";

function ShareItems() {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);

  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [condition, setCondition] = useState("");
  const [availability, setAvailability] = useState("");
  const [currentScreen, setCurrentScreen] = useState("home");

  // GET - Load items from backend
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get(`${API_URL}/share-items`);
      setItems(response.data);
    } catch (error) {
      console.error("Error loading items:", error);
      alert("Unable to load shared items. Please check backend.");
    }
  };

  // POST - Share a new item
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let imageData = null;

      if (image) {
        imageData = await new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;

          reader.readAsDataURL(image);
        });
      }

      const newItem = {
        itemName,
        category,
        condition,
        availability,
        description,
        location,
        image: imageData,
        user_id: Number(localStorage.getItem("sharesphere-user-id"))
      };

      await axios.post(`${API_URL}/share-items`, newItem);

      alert("Item shared successfully!");

      setItemName("");
      setCategory("");
      setCondition("");
      setAvailability("");
      setDescription("");
      setLocation("");
      setImage(null);

      e.target.reset();

      await fetchItems();
      setCurrentScreen("view");

    } catch (error) {
      console.error("Error sharing item:", error);
      alert(
        error.response?.data?.detail ||
        "Unable to share item. Please try again."
      );
    }
  };

  // DELETE - Delete item from backend
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    );

    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/share-items/${id}`);

        alert("Item deleted successfully!");

        setSelectedItem(null);
        await fetchItems();

      } catch (error) {
        console.error("Error deleting item:", error);
        alert(
          error.response?.data?.detail ||
          "Unable to delete item."
        );
      }
    }
  };

  // Item Details Screen
  if (selectedItem) {
    return (
      <ItemDetails
        item={selectedItem}
        onBack={() => setSelectedItem(null)}
      />
    );
  }

  return (
    <div className="share-page">

      {/* MAIN PAGE */}
      {currentScreen === "home" && (
        <div className="share-home">

          <div className="share-heading">
            <h1>Share Items 📦</h1>
            <p>
              Someone in your community might need what you don't!
            </p>
          </div>

          <div className="share-home-buttons">

            <div className="share-home-card">
              <span>➕</span>
              <h2>Create Item</h2>
              <p>Add a new item and share it with your community.</p>

              <button onClick={() => setCurrentScreen("create")}>
                Create Item →
              </button>
            </div>

            <div className="share-home-card">
              <span>📦</span>
              <h2>View Items</h2>
              <p>View all the items you have already shared.</p>

              <button onClick={() => {
                fetchItems();
                setCurrentScreen("view");
              }}>
                View Items →
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CREATE ITEM PAGE */}
      {currentScreen === "create" && (
        <>
          <button
            className="share-back-btn"
            onClick={() => setCurrentScreen("home")}
          >
            ← Back
          </button>

          <div className="share-heading">
            <h1>Share an Item 📦</h1>
            <p>
              Someone in your community might need what you don't!
            </p>
          </div>

          <div className="share-form">
            <h2>Item Details</h2>

            <form onSubmit={handleSubmit}>

              <label>Item Name</label>
              <input
                type="text"
                placeholder="Enter item name"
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

              <label>Item Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                required
              >
                <option value="">Select Condition</option>
                <option>New</option>
                <option>Good</option>
                <option>Used</option>
              </select>

              <label>Availability</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                required
              >
                <option value="">Select Availability</option>
                <option>Pickup Available</option>
                <option>Delivery Available</option>
                <option>Both</option>
              </select>

              <label>Description</label>
              <textarea
                placeholder="Describe your item..."
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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

              <label>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />

              <button type="submit">Share Item 💚</button>

            </form>
          </div>
        </>
      )}

      {/* VIEW ITEMS PAGE */}
      {currentScreen === "view" && (
        <div className="shared-items">

          <button
            className="share-back-btn"
            onClick={() => setCurrentScreen("home")}
          >
            ← Back
          </button>

          <div className="share-heading">
            <h1>Recently Shared Items 📦</h1>
            <p>Here are all the items you have shared.</p>
          </div>

          <button
            className="create-new-item-btn"
            onClick={() => setCurrentScreen("create")}
          >
            + Create New Item
          </button>

          <div className="shared-items-grid">

            {items.length === 0 ? (
              <p className="no-shared-items">
                No items shared yet. Create your first item!
              </p>
            ) : (
              items.map((item) => (
                <div className="item-card" key={item.id}>

                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.itemName}
                    />
                  )}

                  <h3>{item.itemName}</h3>
                  <p>{item.category}</p>

                  <div className="item-buttons">

                    <button onClick={() => setSelectedItem(item)}>
                      View Details
                    </button>

                    <button onClick={() => handleDelete(item.id)}>
                      Delete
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

export default ShareItems;