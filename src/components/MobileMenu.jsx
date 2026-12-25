import React, { useState } from "react";

function MobileMenu({ onNavigate, menuItems }) {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMenuItems = [
    "Dashboard",
    "Share Items",
    "Request Items",
    "Community",
    "My Activities"
  ];

  const items = menuItems || defaultMenuItems;

  const handleMenuClick = (item) => {
    onNavigate(item);
    setIsOpen(false);
  };

  return (
    <div className="mobile-navbar">
      <button
        className="menu-icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {isOpen && (
        <div className="mobile-dropdown">
          {items.map((item, index) => (
            <p
              key={index}
              onClick={() => handleMenuClick(item)}
            >
              {item}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default MobileMenu;