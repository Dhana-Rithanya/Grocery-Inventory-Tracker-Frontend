import { useOutletContext } from "react-router-dom";
import "../Styles/ShoppingList.css";

function ShoppingList() {
  const { data } = useOutletContext();


  const lowStockItems = data.filter(item => item.quantity <= 1);

 
  const today = new Date();
  const expiredItems = data.filter(item => {
    if (!item.expiryDate) return false;
    const exp = new Date(item.expiryDate);
    return exp < today;
  });

  const combined = [
    ...lowStockItems,
    ...expiredItems.filter(e => !lowStockItems.some(ls => ls.id === e.id))
  ];

  return (
    <div className="list-box">
      <h1 className="list-title">Shopping List</h1>

      {combined.length === 0 ? (
        <p className="empty-text">Nothing to buy — all good!</p>
      ) : (
        <ul className="item-list">
          {combined.map(item => (
            <li key={item.id} className="item-row">
              <span>{item.name}</span>
              <span>
                {item.quantity <= 1 ? `Low stock (${item.quantity})` : ""}
                {item.expiryDate && new Date(item.expiryDate) < today
                  ? "Expired"
                  : ""}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShoppingList;
