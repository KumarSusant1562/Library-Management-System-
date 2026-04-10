import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
          <Link to="/dashboard" className="nav-link">
            <span>🏠</span> Dashboard
          </Link>
          <Link to="/books" className="nav-link">
            <span>📖</span> Books
          </Link>
          <Link to="/my-books" className="nav-link">
            <span>📚</span> My Books
          </Link>
          {user?.role === 'admin' && (
            <Link to="/transactions" className="nav-link">
              <span>📊</span> Transactions
            </Link>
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
