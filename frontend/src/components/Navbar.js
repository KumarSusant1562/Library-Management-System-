import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" className="navbar-home-link">
            <span className="logo-icon">📚</span>
            <span>Library MS</span>
          </Link>
        </div>

        <div className="navbar-links">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span>🏠</span> Dashboard
          </NavLink>
          <NavLink to="/books" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span>📖</span> Books
          </NavLink>
          <NavLink to="/my-books" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span>📚</span> My Books
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/transactions" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <span>📊</span> Transactions
            </NavLink>
          )}
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{user?.role}</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
