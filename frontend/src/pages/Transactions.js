import React, { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import './Transactions.css';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      const { data } = await API.get('/transactions/active');
      setTransactions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setLoading(false);
    }
  }, []);

  const filterTransactions = useCallback(() => {
    if (statusFilter === 'all') {
      setFilteredTransactions(transactions);
    } else {
      setFilteredTransactions(transactions.filter(t => t.status === statusFilter));
    }
  }, [transactions, statusFilter]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    filterTransactions();
  }, [filterTransactions]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate, status) => {
    return status === 'issued' && new Date(dueDate) < new Date();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="transactions-container">
          <div className="loading">Loading transactions...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="transactions-container">
        <div className="transactions-header">
          <h1>📊 All Transactions</h1>
          
          <div className="filter-controls">
            <button
              className={statusFilter === 'all' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setStatusFilter('all')}
            >
              All ({transactions.length})
            </button>
            <button
              className={statusFilter === 'issued' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setStatusFilter('issued')}
            >
              Issued ({transactions.filter(t => t.status === 'issued').length})
            </button>
            <button
              className={statusFilter === 'overdue' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setStatusFilter('overdue')}
            >
              Overdue ({transactions.filter(t => isOverdue(t.dueDate, t.status)).length})
            </button>
          </div>
        </div>

        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Member</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Fine</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(transaction => (
                <tr key={transaction._id} className={isOverdue(transaction.dueDate, transaction.status) ? 'overdue-row' : ''}>
                  <td>
                    <div className="book-cell">
                      <img src={transaction.book?.coverImage} alt={transaction.book?.title} loading="lazy" />
                      <div>
                        <div className="book-title">{transaction.book?.title}</div>
                        <div className="book-author">{transaction.book?.author}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="member-cell">
                      <div className="member-name">{transaction.user?.name}</div>
                      <div className="member-email">{transaction.user?.email}</div>
                    </div>
                  </td>
                  <td>{formatDate(transaction.issueDate)}</td>
                  <td className={isOverdue(transaction.dueDate, transaction.status) ? 'overdue-text' : ''}>
                    {formatDate(transaction.dueDate)}
                  </td>
                  <td>
                    <span className={`status-badge status-${isOverdue(transaction.dueDate, transaction.status) ? 'overdue' : transaction.status}`}>
                      {isOverdue(transaction.dueDate, transaction.status) ? 'overdue' : transaction.status}
                    </span>
                  </td>
                  <td className="fine-cell">
                    {transaction.fine > 0 ? `$${transaction.fine}` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTransactions.length === 0 && (
            <div className="no-data">No transactions found</div>
          )}
        </div>
      </div>
    </>
  );
};

export default Transactions;
