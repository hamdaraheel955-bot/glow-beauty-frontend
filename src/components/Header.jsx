import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // =========================================
  // CHECK LOGIN
  // =========================================

  const checkAuth = () => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
  };

  // =========================================
  // AUTH LISTENER
  // =========================================

  useEffect(() => {
    checkAuth();

    const updateAuth = () => {
      checkAuth();
    };

    window.addEventListener("storage", updateAuth);
    window.addEventListener("authChanged", updateAuth);

    return () => {
      window.removeEventListener("storage", updateAuth);
      window.removeEventListener("authChanged", updateAuth);
    };
  }, []);

  // =========================================
  // CLOSE MOBILE MENU
  // =========================================

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // =========================================
  // LOGOUT
  // =========================================

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login");
  };

  return (
    <header className="main-header">
      <div className="header-container">

        {/* =====================================
            LOGO
        ===================================== */}

        <Link
          to="/"
          className="header-logo"
          onClick={closeMenu}
        >
          <span className="logo-flower">🌸</span>
          <span>Glow Beauty</span>
        </Link>

        {/* =====================================
            MOBILE MENU BUTTON
        ===================================== */}

        <button
          type="button"
          className={`mobile-menu-button ${
            menuOpen ? "menu-active" : ""
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* =====================================
            NAVIGATION
        ===================================== */}

        <nav
          className={`header-nav ${
            menuOpen ? "mobile-nav-open" : ""
          }`}
        >

          {/* HOME */}

          <Link
            to="/"
            onClick={closeMenu}
          >
            Home
          </Link>

          {/* PRODUCTS */}

          <Link
            to="/products"
            onClick={closeMenu}
          >
            Products
          </Link>

          {/* PROFILE */}

          <Link
            to="/profile"
            onClick={closeMenu}
          >
            Profile 👤
          </Link>

          {/* BEAUTY ASSISTANT */}

          <Link
            to="/beauty-assistant"
            className="assistant-link"
            onClick={closeMenu}
          >
            ✨ Beauty Assistant
          </Link>

          {/* ADMIN PANEL */}

          <Link
            to="/admin"
            className="admin-link"
            onClick={closeMenu}
          >
            ⚙️ Admin Panel
          </Link>

          {/* LOGIN */}

          {!isLoggedIn && (
            <Link
              to="/login"
              className="login-link"
              onClick={closeMenu}
            >
              🔐 Login
            </Link>
          )}

          {/* REGISTER */}

          {!isLoggedIn && (
            <Link
              to="/register"
              className="register-link"
              onClick={closeMenu}
            >
              📝 Register
            </Link>
          )}

          {/* LOGOUT */}

          {isLoggedIn && (
            <button
              type="button"
              className="logout-button"
              onClick={logout}
            >
              🚪 Logout
            </button>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Header;