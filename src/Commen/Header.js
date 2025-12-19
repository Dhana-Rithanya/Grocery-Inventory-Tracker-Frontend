import { NavLink } from "react-router-dom";
import "../App.css";
function Header() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <header className="header">
      <NavLink to="/">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3081/3081840.png"
          alt="logo"
          style={{ cursor: "pointer", height: 45 }}
        />
      </NavLink>
      <h1>Grocery Tracker</h1>
      <div className="links">
        <NavLink to={"/"}>Home</NavLink>
        <span className="nav-scroll" onClick={() => scrollToSection("about")}>
          About
        </span>

        <span className="nav-scroll" onClick={() => scrollToSection("contact")}>
          Contact
        </span>
        <NavLink to={"/list"}>Shopping List</NavLink>
        <NavLink to={"/login"}>Login</NavLink>
      </div>
    </header>
  );
}
export default Header;
