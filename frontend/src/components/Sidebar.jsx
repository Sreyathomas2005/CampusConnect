
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FilePlus,
  ClipboardList,
  Settings,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { user } = useAuth();

  const studentLinks = [
    { name: "Dashboard", path: "/student", icon: LayoutDashboard },
    { name: "Submit Complaint", path: "/submit-complaint", icon: FilePlus },
    { name: "My Complaints", path: "/my-complaints", icon: ClipboardList },
  ];

  const adminLinks = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Manage Complaints", path: "/manage-complaints", icon: Settings },
  ];

  const links = user?.role === "ADMIN" ? adminLinks : studentLinks;

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        {user?.role === "ADMIN" ? "Admin Panel" : "Student Panel"}
      </div>

      <nav className="sidebar-links">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
