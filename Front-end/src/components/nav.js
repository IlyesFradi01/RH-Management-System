import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Nav = () => {
    const auth = localStorage.getItem('admin') || localStorage.getItem('Badmin');
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const logout = () => {
        localStorage.clear();
        navigate('/login');
    }

    const menuItems = [
        { path: "/", label: "Dashboard", icon: "📊" },
        { path: "/boite", label: "Boite de reception", icon: "📬" },
        { path: "/employee", label: "Employees", icon: "👥" },
        { path: "/addem", label: "Add Employee", icon: "➕" },
        { path: "/addrh", label: "Add Admin", icon: "👤" },
      
    ];

    if (!auth) {
        return null;
    }

    return (
        <>
            {/* Mobile Menu Toggle */}
            <button 
                className="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
            >
                <span className={isMobileMenuOpen ? "hamburger open" : "hamburger"}>
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
            </button>

            {/* Sidebar */}
            <aside className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <span className="logo-icon">🏢</span>
                        <span className="logo-text">HR System</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <ul className="sidebar-menu">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <Link
                                    to={item.path}
                                    className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="sidebar-icon">{item.icon}</span>
                                    <span className="sidebar-label">{item.label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={logout} className="sidebar-logout">
                        <span className="sidebar-icon">🚪</span>
                        <span className="sidebar-label">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isMobileMenuOpen && (
                <div 
                    className="sidebar-overlay"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
            )}
        </>
    );
}

export default Nav;