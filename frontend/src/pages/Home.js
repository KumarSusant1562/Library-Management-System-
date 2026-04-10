import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Home.css';

const highlights = [
  { value: '10k+', label: 'Books ready to explore' },
  { value: '24/7', label: 'Access to your library account' },
  { value: 'Fast', label: 'Borrowing, returns, and tracking' }
];

const features = [
  {
    icon: '📚',
    title: 'Explore a huge collection',
    text: 'Browse books by category, author, or availability with a clean, responsive experience.'
  },
  {
    icon: '🎯',
    title: 'Personalized recommendations',
    text: 'Discover books that match your reading history and keep your list moving.'
  },
  {
    icon: '🔐',
    title: 'Secure member access',
    text: 'Log in once and manage your borrowed books, returns, and account activity in one place.'
  }
];

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <main className="home-page">
      <section className="hero-shell">
        <div className="hero-top-actions">
          {user ? (
            <Link to="/dashboard" className="primary-action">
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="primary-action">
                Get Started
              </Link>
              <Link to="/login" className="secondary-action">
                Sign In
              </Link>
            </>
          )}
        </div>

        <div className="hero-copy">
          <span className="eyebrow">Library Management System</span>
          <h1>
            Transforming <span>Libraries </span> into Smart Digital  <strong>Knowledge </strong> Hubs.
          </h1>
          <p>
            Manage books, track activity, and return to a polished dashboard experience built for readers, staff, and admins.
          </p>

          <div className="hero-highlights">
            {highlights.map((item) => (
              <div key={item.label} className="highlight-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="floating-card large-card">
            <span className="card-label">Today</span>
            <div className="card-value">128</div>
            <p>books available for borrowing</p>
          </div>
          <div className="floating-card accent-card">
            <span className="card-label">Your Shelf</span>
            <div className="card-value">14</div>
            <p>active reads and recent returns</p>
          </div>
          <div className="glow glow-one" />
          <div className="glow glow-two" />
        </div>
      </section>

      <section className="feature-section">
        <div className="section-heading">
          <span className="eyebrow">Why it works</span>
          <h2>Everything you need starts here.</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-brand-block">
          <div className="footer-brand">
            <span className="footer-mark">📚</span>
            <div>
              <h3>Library MS</h3>
              <p>Clean borrowing, modern tracking, and a better reading experience.</p>
            </div>
          </div>
        </div>

        <div className="footer-links-block">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>

        <div className="footer-copy-block">
          <p>Made for readers, admins, and members who want a fast library workflow.</p>
          <span>© 2026 Library Management System</span>
        </div>
      </footer>
    </main>
  );
};

export default Home;