import React, { useState, useEffect, useContext, useCallback } from 'react';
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

  const fetchDashboardData = useCallback(async () => {
    try {
      const [booksRes, transactionsRes, recommendationsRes] = await Promise.all([
        API.get('/books'),
        API.get('/transactions/my'),
        API.get(`/recommendations/${user._id}`)
      ]);

      const books = booksRes.data;
      const transactions = transactionsRes.data;

      setStats({
        totalBooks: books.length,
        borrowedBooks: transactions.filter(t => t.status === 'issued').length,
        availableBooks: books.filter(b => b.isAvailable).length,
        overdueBooks: transactions.filter(t => t.status === 'overdue').length
      });

      setRecentTransactions(transactions.slice(0, 5));
      setRecommendations(recommendationsRes.data.slice(0, 4));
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
                    <img src={book.coverImage} alt={book.title} />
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
      </div>
    </>
  );
};

export default Dashboard;
