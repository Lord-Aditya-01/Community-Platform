import "../styles/header.css";
import { useAuth } from "../context/AuthContext";
import { useLocation, Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {

  const { user, logout } = useAuth();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Food", path: "/food" },
    { name: "Education", path: "/education" },
    { name: "Health", path: "/health" },
    { name: "Governance", path: "/governance" },
  ];

  return (
    <header className="header">

      {/* LOGO */}
      <div className="header-logo">
        🌍 Community Platform
      </div>

      {/* NAVIGATION */}
      <nav className="header-nav">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={location.pathname === item.path ? "active" : ""}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* RIGHT SIDE */}
      <div className="header-right">

        {/* Notification */}
        <div className="notification">🔔</div>

        {/* PROFILE */}
        <div className="profile-wrapper">

          <div className="profile" onClick={() => setOpen(!open)}>
            <div className="profile-icon">👤</div>
            <span>{user?.name || "Guest"}</span>
          </div>

          {open && (
            <div className="dropdown">
              <p>Profile</p>
              <p>Settings</p>
              <p onClick={() => {
                logout();
                window.location.href = "/login";
                }}>
                Logout
              </p>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}
