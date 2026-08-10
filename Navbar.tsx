import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, Moon, Sun, Home } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "../App.css";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/expense-tracker">
          💰 Expense Tracker
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/expense-tracker">
          <Home size={20} />
          Home
        </Link>

          <NotificationBell />

        
        <Link to="/profile">
          <User size={20} />
          {user?.name}
        </Link>

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}