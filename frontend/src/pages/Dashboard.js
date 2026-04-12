import React, { useState, useEffect, useContext, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalBooks: 0,
    borrowedBooks: 0,
    availableBooks: 0,
    overdueBooks: 0
  });
  const [recommendations, setRecommendations] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const dueSoonTransactions = recentTransactions
    .filter(transaction => transaction.status === 'issued')
    .sort((left, right) => new Date(left.dueDate) - new Date(right.dueDate))
    .slice(0, 3);

  const categorySummary = recommendations.reduce((summary, book) => {
    summary[book.category] = (summary[book.category] || 0) + 1;
    return summary;
  }, {});

  const topCategories = Object.entries(categorySummary)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3);

  const fetchDashboardData = useCallback(async () => {
    try {
      const [booksRes, transactionsRes, recommendationsRes] = await Promise.all([
        API.get('/books'),
        API.get('/transactions/my'),
        API.get(`/recommendations/${user._id}`)
      ]);

      const books = Array.isArray(booksRes.data) ? booksRes.data : [];
      const transactions = Array.isArray(transactionsRes.data) ? transactionsRes.data : [];
      const recommendedBooks = Array.isArray(recommendationsRes.data) ? recommendationsRes.data : [];

      setStats({
        totalBooks: books.length,
        borrowedBooks: transactions.filter(t => t.status === 'issued').length,
        availableBooks: books.filter(b => b.isAvailable).length,
        overdueBooks: transactions.filter(t => t.status === 'overdue').length
      });

      setRecentTransactions(transactions.slice(0, 5));
      setRecommendations(recommendedBooks.slice(0, 4));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="dashboard-container">
          <div className="loading">Loading dashboard...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}! 👋</h1>
          <p>Here's what's happening with your library account</p>
        </div>

        <div className="dashboard-hero">
          <div className="hero-panel hero-panel-primary">
            <span className="hero-kicker">Today at a glance</span>
            <h2>Your library activity is live and ready.</h2>
            <p>
              Use the quick actions to browse books, check borrowed items, and get back to the books you care about.
            </p>
            <div className="quick-actions">
              <Link to="/books" className="quick-action-btn primary">Browse Books</Link>
              <Link to="/my-books" className="quick-action-btn secondary">My Books</Link>
              {user?.role === 'admin' && (
                <Link to="/transactions" className="quick-action-btn secondary">Transactions</Link>
              )}
            </div>
          </div>

          <div className="hero-panel hero-panel-secondary">
            <span className="hero-kicker">Snapshot</span>
            <div className="snapshot-grid">
              <div>
                <strong>{recentTransactions.length}</strong>
                <span>Recent actions</span>
              </div>
              <div>
                <strong>{dueSoonTransactions.length}</strong>
                <span>Due soon</span>
              </div>
              <div>
                <strong>{topCategories.length}</strong>
                <span>Preferred categories</span>
              </div>
              <div>
                <strong>{recommendations.length}</strong>
                <span>Suggestions</span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <h3>{stats.totalBooks}</h3>
              <p>Total Books</p>
            </div>
          </div>

          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.availableBooks}</h3>
              <p>Available Books</p>
            </div>
          </div>

          <div className="stat-card orange">
            <div className="stat-icon">📖</div>
            <div className="stat-content">
              <h3>{stats.borrowedBooks}</h3>
              <p>Books Borrowed</p>
            </div>
          </div>

          <div className="stat-card red">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <h3>{stats.overdueBooks}</h3>
              <p>Overdue Books</p>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <h2>📚 Recommended for You</h2>
            {recommendations.length > 0 ? (
              <div className="recommendations-grid">
                {recommendations.map(book => (
                  <div key={book._id} className="recommendation-card">
                    <img src={book.coverImage} alt={book.title} loading="lazy" />
                    <h4>{book.title}</h4>
                    <p>{book.author}</p>
                    <span className="category-badge">{book.category}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">Start borrowing books to get personalized recommendations!</p>
            )}
          </div>

          <div className="dashboard-section">
            <h2>📋 Recent Activity</h2>
            {recentTransactions.length > 0 ? (
              <div className="transactions-list">
                {recentTransactions.map(transaction => (
                  <div key={transaction._id} className="transaction-item">
                    <div className="transaction-book">{transaction.book?.title}</div>
                    <div className={`transaction-status status-${transaction.status}`}>
                      {transaction.status}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">No recent activity</p>
            )}
          </div>
        </div>

        <div className="dashboard-grid dashboard-grid-bottom">
          <div className="dashboard-section">
            <h2>⏰ Due Soon</h2>
            {dueSoonTransactions.length > 0 ? (
              <div className="due-list">
                {dueSoonTransactions.map(transaction => (
                  <div key={transaction._id} className="due-item">
                    <div>
                      <h4>{transaction.book?.title}</h4>
                      <p>{transaction.book?.author}</p>
                    </div>
                    <span className="due-date-pill">
                      {new Date(transaction.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">No active loans are close to their due date.</p>
            )}
          </div>

          <div className="dashboard-section">
            <h2>🏷️ Top Categories</h2>
            {topCategories.length > 0 ? (
              <div className="category-list">
                {topCategories.map(([category, count]) => (
                  <div key={category} className="category-row">
                    <span>{category}</span>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">Borrow books to build a reading profile.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
