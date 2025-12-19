import React from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import "../Styles/Inventory.css";

function InventoryCard({ item }) {
  const navigate = useNavigate();
  const { data, setData } = useOutletContext();

  const isLowStock = item.quantity <= 1;

  const today = new Date();
  let isExpiringSoon = false;
  if (item.expiryDate) {
    const expDate = new Date(item.expiryDate);
    const diff = (expDate - today) / (1000 * 60 * 60 * 24);
    if (diff >= 0 && diff <= 3) isExpiringSoon = true;
  }

  let borderColor = "blue";
  if (isLowStock) borderColor = "yellow";
  if (isExpiringSoon) borderColor = "red";

  return (
    <div className="card" style={{ borderLeft: `6px solid ${borderColor}` }}>
      <h3>{item.name}</h3>
      <p>Quantity: {item.quantity}</p>
      {item.expiryDate && (
        <p>Expiry: {new Date(item.expiryDate).toLocaleDateString()}</p>
      )}

      <div className="cardactions">
        <button
          className="edit"
          onClick={() => navigate(`/edit/${item.id}`)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => {
            const updatedList = data.filter((dataItem) => dataItem.id !== item.id);
            setData(updatedList);
            alert("Item deleted successfully");
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default InventoryCard;
