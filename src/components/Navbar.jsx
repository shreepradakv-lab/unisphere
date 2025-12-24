import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/subjects", label: "Subjects", icon: "📖" },
    { path: "/attendance", label: "Attendance", icon: "✅" },
    { path: "/resources", label: "Resources", icon: "📚" },
    { path: "/assignments", label: "Assignments", icon: "📝" },
    { path: "/timetable", label: "Timetable", icon: "📅" },
    { path: "/announcements", label: "Announcements", icon: "📢" },
    { path: "/profile", label: "Profile", icon: "👤" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-brand">UniSphere</h1>
        <span className="navbar-user">Welcome, Shree</span>
      </div>
      
      <div className="navbar-center">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="navbar-right">
        <button onClick={handleLogout} className="navbar-logout">
          <span className="logout-icon">🚪</span>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;