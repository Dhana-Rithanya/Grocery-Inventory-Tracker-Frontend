import { useNavigate , useOutletContext} from "react-router-dom";
import "../Styles/Home.css";
import "../Styles/About.css";
import "../Styles/Contact.css";

function Home() {
  const navigate = useNavigate();
  const { data } = useOutletContext();
    
  
    const totalItems = data.length;
    const lowStockItems = data.filter(item => item.quantity <= 1);
  
    const today = new Date();
    const expiringSoonItems = data.filter(item => {
      if (!item.expiryDate) return false;
      const expDate = new Date(item.expiryDate);
      const diff = (expDate - today) / (1000 * 60 * 60 * 24);
      return diff <= 2;
    });
  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Smart Grocery Inventory System</h1>
          <p className="hero-subtitle">
            Manage, track, and shop your groceries easily
          </p>
          <div className="buttons">
            <button className="hero-btn" onClick={() => navigate("/add")}>
              + Add New Item
            </button>
            <button
              className="hero-btn"
              onClick={() => navigate("/inventories")}
            >
              Explore Now
            </button>
            <button
              className="hero-btn"
              onClick={() => navigate("/list")}
            >
              Get Shopping List
            </button>
          </div>
        </div>
      </section>
      <div className="stats-box">
        <div className="stat-card total">
          <p>Total Items</p>
          <h2>{totalItems}</h2>
        </div>

        <div className="stat-card low">
          <p>Low Stock</p>
          <h2>{lowStockItems.length}</h2>
        </div>

        <div className="stat-card expiring">
          <p>Expiring Soon</p>
          <h2>{expiringSoonItems.length}</h2>
        </div>
      </div>

 
      <section className="home-section">
        <h2>Low Stock Items</h2>
        {lowStockItems.length === 0 ? (
          <p>No low stock items</p>
        ) : (
          <ul>
            {lowStockItems.map(item => (
              <li key={item.id}>
                {item.name} (Qty: {item.quantity})
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="home-section">
        <h2>Expiring Soon</h2>
        {expiringSoonItems.length === 0 ? (
          <p>No items expiring soon</p>
        ) : (
          <ul>
            {expiringSoonItems.map(item => (
              <li key={item.id}>
                {item.name} - Expiry:{" "}
                {new Date(item.expiryDate).toLocaleDateString()}
              </li>
            ))}
          </ul>
        )}
      </section>

      
      <div className="about-page" id="about">
        <h1>About Us</h1>

        <p className="about-text">
          Our Grocery Inventory Management System is designed to help users
          efficiently manage their daily grocery needs. We focus on freshness,
          quality, and smart tracking to reduce waste and save time.
        </p>

        <div className="about-features">
          <div className="feature-card">
            <h3>Quality Products</h3>
            <p>We ensure reliable and well-managed grocery items.</p>
          </div>

          <div className="feature-card">
            <h3>Smart Management</h3>
            <p>Track stock, expiry dates, and quantities easily.</p>
          </div>

          <div className="feature-card">
            <h3>User Friendly</h3>
            <p>Simple and clean interface for smooth experience.</p>
          </div>
        </div>
      </div>

      <div className="contact-page" id="contact">
        <h1>Contact Us</h1>

        <p className="contact-text">
          Have questions or feedback? Feel free to reach out to us.
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Home;
