import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <span className="brand">🔐 QuickCheckout</span>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}>
            Checkout
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}>
            Register
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
