
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">F</div>
        <span>FinTrack</span>
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard">
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/transactions">
          <Receipt size={19} />
          Transactions
        </NavLink>

        <NavLink to="/budgets">
          <Wallet size={19} />
          Budgets
        </NavLink>

        <NavLink to="/reports">
          <BarChart3 size={19} />
          Analytics
        </NavLink>

        <NavLink to="/settings">
          <Settings size={19} />
          Settings
        </NavLink>

      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={19} />
        Logout
      </button>

    </aside>
  );
}

export default Navbar;