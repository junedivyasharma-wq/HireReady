import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth.js";
import "../style/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { handleLogout, loading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogoutClick = async () => {
    await handleLogout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <button className="navbar-brand" type="button" onClick={() => navigate("/")}>
        <span className="navbar-brand-mark">H</span>
        HireReady
      </button>

      <div className="navbar-account">
        <button
          className="navbar-account-button"
          type="button"
          aria-expanded={isMenuOpen}
          aria-haspopup="menu"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span className="navbar-account-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3" />
              <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
            </svg>
          </span>
          My account
          <svg className="navbar-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m7 9 5 5 5-5" />
          </svg>
        </button>

        {isMenuOpen && (
          <div className="navbar-menu" role="menu">
            <button className="navbar-menu-item" type="button" role="menuitem" onClick={() => navigate("/profile")}>
              Profile
            </button>
            <button
              className="navbar-menu-item navbar-logout"
              type="button"
              role="menuitem"
              onClick={handleLogoutClick}
              disabled={loading}
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
