import { Outlet } from "react-router-dom";
import "./App.css";
import Header from "./Commen/Header.js";
import { useEffect, useState } from "react";
function App() {
  let [data, setData] = useState([]);
  useEffect(() => {
    const fetchGroceryData = async () => {
      try {
        const response = await fetch("http://localhost:3000/Grocery.json");
        const data = await response.json();
        setData(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchGroceryData();
  }, []);

  return (
    <div className="App">
      <Header></Header>
      <Outlet context={{ data, setData }}></Outlet>
    </div>
  );
}

export default App;
