
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LogOut,
  UserCircle,
  Bell,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getMyNotifications } from "../services/complaintService";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [unreadCount, setUnreadCount] = useState(0);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("campusconnect_theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "campusconnect_theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  useEffect(() => {
    const loadUnreadCount = async () => {
      const notifications = await getMyNotifications();

      setUnreadCount(
        notifications.filter((notification) => !notification.read).length
      );
    };

    loadUnreadCount();

    const interval = setInterval(loadUnreadCount, 3000);

    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleTheme = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <GraduationCap size={30} />
        <span>CampusConnect</span>
      </Link>

      <div className="navbar-right">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {user ? (
          <>
            {user.role === "STUDENT" && (
              <>
                <Link
                  to="/student/profile"
                  className="profile-nav-link"
                  title="My Profile"
                >
                  <UserCircle size={20} />
                  <span>Profile</span>
                </Link>

                <Link
                  to="/student/notifications"
                  className="notification-link"
                >
                  <Bell size={21} />
                  {unreadCount > 0 && (
                    <span className="notification-badge">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            <div className="navbar-user">
              <UserCircle size={21} />
              <span>{user.name}</span>
            </div>

            <button className="logout-button" onClick={handleLogout}>
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">Login</Link>
            <Link to="/register" className="nav-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
