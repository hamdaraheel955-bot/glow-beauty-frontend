import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setSidebarOpen(false);
    navigate("/login");
    window.location.reload();
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      {/* ================= HEADER ================= */}

      <nav className="custom-navbar">

        <div className="nav-left">

          {/* MOBILE MENU */}
          <button
            type="button"
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          {/* LOGO */}
          <Link
            to="/"
            className="logo"
            onClick={closeSidebar}
          >
            🌸 Glow Beauty
          </Link>

        </div>


        {/* DESKTOP LOGIN / REGISTER */}

        <div className="nav-right">

          {!user ? (
            <>
              <Link
                to="/login"
                className="nav-btn"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="nav-btn register"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              className="logout-btn"
              onClick={logout}
            >
              Logout
            </button>
          )}

        </div>

      </nav>


      {/* ================= MOBILE OVERLAY ================= */}

      <div
        className={`header-overlay ${
          sidebarOpen ? "header-overlay-show" : ""
        }`}
        onClick={closeSidebar}
      />


      {/* ================= SIDEBAR ================= */}

      <div
        className={`sidebar ${
          sidebarOpen ? "active" : ""
        }`}
      >

        <div className="mobile-sidebar-top">

          <span>
            🌸 Glow Beauty
          </span>

          <button
            type="button"
            onClick={closeSidebar}
          >
            ×
          </button>

        </div>


        <Link
          to="/"
          className="side-link"
          onClick={closeSidebar}
        >
          🏠 Home
        </Link>

        <Link
          to="/products"
          className="side-link"
          onClick={closeSidebar}
        >
          💄 Products
        </Link>

        <Link
          to="/beauty-assistant"
          className="side-link"
          onClick={closeSidebar}
        >
          🤖 Beauty Assistant
        </Link>

        <Link
          to="/recently-viewed"
          className="side-link"
          onClick={closeSidebar}
        >
          🕒 Recently Viewed
        </Link>

        <Link
          to="/wishlist"
          className="side-link"
          onClick={closeSidebar}
        >
          ❤️ Wishlist
        </Link>

        <Link
          to="/cart"
          className="side-link"
          onClick={closeSidebar}
        >
          🛒 Cart
        </Link>

        <Link
          to="/orders"
          className="side-link"
          onClick={closeSidebar}
        >
          📦 Orders
        </Link>

        <Link
          to="/coupons"
          className="side-link"
          onClick={closeSidebar}
        >
          🎟 Coupons
        </Link>

        <Link
          to="/profile"
          className="side-link"
          onClick={closeSidebar}
        >
          👤 Profile
        </Link>

        {user?.role === "admin" && (
          <Link
            to="/admin"
            className="side-link"
            onClick={closeSidebar}
          >
            ⚙️ Admin Panel
          </Link>
        )}


        {/* MOBILE LOGIN / REGISTER */}

        <div className="mobile-auth-buttons">

          {!user ? (
            <>
              <Link
                to="/login"
                className="mobile-login"
                onClick={closeSidebar}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="mobile-register"
                onClick={closeSidebar}
              >
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              className="mobile-logout"
              onClick={logout}
            >
              Logout
            </button>
          )}

        </div>

      </div>
    </>
  );
}

export default Navbar;