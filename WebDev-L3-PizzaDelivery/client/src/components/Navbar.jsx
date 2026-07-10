import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaPizzaSlice,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  const closeMenu = () => setMenuOpen(false);

  const logout = () => {
    localStorage.removeItem("token");
    closeMenu();
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link fw-semibold ${
      isActive ? "text-warning" : "text-white"
    }`;

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top shadow"
      style={{
        background: "linear-gradient(90deg,#E63946,#B5172F)",
      }}
    >
      <div className="container-fluid px-lg-5">

        {/* Logo */}

        <NavLink
          to="/"
          onClick={closeMenu}
          className="navbar-brand fw-bold fs-3 d-flex align-items-center"
        >
          <FaPizzaSlice className="me-2 text-warning" />
          PizzaHub
        </NavLink>

        {/* Mobile Toggle */}

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >
          {/* Navigation */}

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={navLinkClass}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/menu"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Menu
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/offers"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Offers
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                onClick={closeMenu}
                className={navLinkClass}
              >
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Contact
              </NavLink>
            </li>

          </ul>

          {/* Right Side */}

          <div className="d-flex flex-column flex-lg-row align-items-center gap-2 mt-3 mt-lg-0">

            <NavLink
              to="/cart"
              onClick={closeMenu}
              className="btn btn-warning"
            >
              <FaShoppingCart className="me-2" />
              Cart
            </NavLink>

            {token && (
              <NavLink
                to="/orders"
                onClick={closeMenu}
                className="btn btn-outline-light"
              >
                <FaClipboardList className="me-2" />
                Orders
              </NavLink>
            )}

            {isAdmin && (
  <NavLink
    to="/admin/dashboard"
    onClick={closeMenu}
    className="btn btn-outline-warning"
  >
    👨‍💼 Admin
  </NavLink>
)}

            {!token ? (
              <>
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className="btn btn-outline-light"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  onClick={closeMenu}
                  className="btn btn-light"
                >
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className="btn btn-light"
                >
                  <FaUserCircle className="me-2" />
                  Profile
                </NavLink>

                <button
                  className="btn btn-dark"
                  onClick={logout}
                >
                  <FaSignOutAlt className="me-2" />
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;