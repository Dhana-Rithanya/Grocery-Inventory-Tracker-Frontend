import { useOutletContext }   from "react-router-dom";
import InventoryCard from "../Components/InventoryCard";
import "../Styles/Inventory.css";
function Inventory() {
  const {data} = useOutletContext();
  console.log(data);
  return (
    <div>
      <h1>Grocery List</h1>
      <div className="item">
        {data.map((item) => (
          <InventoryCard key={item.id} item={item}/>
        ))}
      </div>
    </div>
  );
}

export default Inventory;
