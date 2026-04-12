import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import './MyBooks.css';

const MyBooks = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBooks();
  }, []);

  const fetchMyBooks = async () => {
    try {
      const { data } = await API.get('/transactions/my');
      setTransactions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching books:', error);
      setLoading(false);
    }
  };

  const handleReturn = async (transactionId) => {
    if (window.confirm('Are you sure you want to return this book?')) {
      try {
        await API.post('/transactions/return', { transactionId });
        alert('Book returned successfully!');
        fetchMyBooks();
      } catch (error) {
        alert(error.response?.data?.message || 'Error returning book');
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const currentlyBorrowed = transactions.filter(t => t.status === 'issued');
  const history = transactions.filter(t => t.status === 'returned');

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="mybooks-container">
          <div className="loading">Loading your books...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="mybooks-container">
        <div className="mybooks-header">
          <h1>📚 My Books</h1>
          <p>Manage your borrowed books and reading history</p>
        </div>

        <div className="section">
          <h2>Currently Borrowed ({currentlyBorrowed.length})</h2>
          
          {currentlyBorrowed.length > 0 ? (
            <div className="books-list">
              {currentlyBorrowed.map(transaction => (
                <div key={transaction._id} className="book-item">
                  <img
                    src={transaction.book?.coverImage}
                    alt={transaction.book?.title}
                    className="book-thumbnail"
                    loading="lazy"
                  />
                  
                  <div className="book-details">
                    <h3>{transaction.book?.title}</h3>
                    <p className="author">by {transaction.book?.author}</p>
                    
                    <div className="transaction-info">
                      <div className="info-item">
                        <span className="label">Issued:</span>
                        <span>{formatDate(transaction.issueDate)}</span>
                      </div>
                      <div className="info-item">
                        <span className="label">Due:</span>
                        <span className={isOverdue(transaction.dueDate) ? 'overdue' : ''}>
                          {formatDate(transaction.dueDate)}
                          {isOverdue(transaction.dueDate) && ' (Overdue)'}
                        </span>
                      </div>
                      {transaction.fine > 0 && (
                        <div className="info-item">
                          <span className="label">Fine:</span>
                          <span className="fine">${transaction.fine}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleReturn(transaction._id)}
                    className="return-btn"
                  >
                    Return Book
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">
              <p>You don't have any borrowed books currently.</p>
              <p>Visit the Books page to borrow books!</p>
            </div>
          )}
        </div>

        <div className="section">
          <h2>Reading History ({history.length})</h2>
          
          {history.length > 0 ? (
            <div className="history-list">
              {history.map(transaction => (
                <div key={transaction._id} className="history-item">
                  <img
                    src={transaction.book?.coverImage}
                    alt={transaction.book?.title}
                    className="history-thumbnail"
                    loading="lazy"
                  />
                  
                  <div className="history-details">
                    <h4>{transaction.book?.title}</h4>
                    <p>{transaction.book?.author}</p>
                    <div className="history-dates">
                      <span>Borrowed: {formatDate(transaction.issueDate)}</span>
                      <span>Returned: {formatDate(transaction.returnDate)}</span>
                    </div>
                  </div>

                  <div className={`status-badge status-${transaction.status}`}>
                    {transaction.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">
              <p>No reading history yet.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyBooks;
