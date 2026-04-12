import React, { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import './Books.css';

const Books = () => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [categories, setCategories] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    description: '',
    publisher: '',
    publishedYear: '',
    totalCopies: 1,
    availableCopies: 1,
    shelf: '',
    coverImage: ''
  });

  const fetchBooks = useCallback(async () => {
    try {
      const { data } = await API.get('/books');
      setBooks(data);
      
      const uniqueCategories = [...new Set(data.map(book => book.category))];
      setCategories(uniqueCategories);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching books:', error);
      setLoading(false);
    }
  }, []);

  const filterBooks = useCallback(() => {
    let filtered = books;

    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.isbn.includes(searchTerm)
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(book => book.category === categoryFilter);
    }

    if (availabilityFilter === 'available') {
      filtered = filtered.filter(book => book.isAvailable);
    }

    if (availabilityFilter === 'unavailable') {
      filtered = filtered.filter(book => !book.isAvailable);
    }

    setFilteredBooks(filtered);
  }, [books, searchTerm, categoryFilter, availabilityFilter]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  useEffect(() => {
    filterBooks();
  }, [filterBooks]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (Number(formData.availableCopies) > Number(formData.totalCopies)) {
        alert('Available copies cannot exceed total copies');
        return;
      }

      const payload = {
        title: formData.title,
        author: formData.author,
        isbn: formData.isbn,
        category: formData.category,
        description: formData.description,
        publisher: formData.publisher,
        publishedYear: formData.publishedYear,
        totalCopies: Number(formData.totalCopies),
        availableCopies: Number(formData.availableCopies),
        shelf: formData.shelf,
        coverImage: formData.coverImage
      };

      if (editingBook) {
        await API.put(`/books/${editingBook._id}`, payload);
      } else {
        await API.post('/books', payload);
      }
      
      setShowAddModal(false);
      setEditingBook(null);
      resetForm();
      fetchBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving book');
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      category: book.category || '',
      description: book.description || '',
      publisher: book.publisher || '',
      publishedYear: book.publishedYear || '',
      totalCopies: book.totalCopies ?? 1,
      availableCopies: book.availableCopies ?? 1,
      shelf: book.shelf || '',
      coverImage: book.coverImage || ''
    });
    setShowAddModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await API.delete(`/books/${id}`);
        fetchBooks();
      } catch (error) {
        alert(error.response?.data?.message || 'Error deleting book');
      }
    }
  };

  const handleIssueBook = async (bookId) => {
    try {
      await API.post('/transactions/issue', { bookId, userId: user._id });
      alert('Book issued successfully!');
      setShowDetailsModal(false);
      setSelectedBook(null);
      await fetchBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Error issuing book');
    }
  };

  const openBookDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsModal(true);
  };

  const closeBookDetails = () => {
    setShowDetailsModal(false);
    setSelectedBook(null);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      category: '',
      description: '',
      publisher: '',
      publishedYear: '',
      totalCopies: 1,
      availableCopies: 1,
      shelf: '',
      coverImage: ''
    });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="books-container">
          <div className="loading">Loading books...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="books-container">
        <div className="books-header">
          <h1>📚 Library Collection</h1>
          
          <div className="books-controls">
            <input
              type="text"
              placeholder="Search by title, author, or ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="category-select"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="category-select"
            >
              <option value="all">All Availability</option>
              <option value="available">Available Only</option>
              <option value="unavailable">Unavailable Only</option>
            </select>

            {user?.role === 'admin' && (
              <button
                onClick={() => {
                  resetForm();
                  setEditingBook(null);
                  setShowAddModal(true);
                }}
                className="add-book-btn"
              >
                + Add Book
              </button>
            )}
          </div>
        </div>

        <div className="books-grid">
          {filteredBooks.map(book => (
            <div
              key={book._id}
              className="book-card"
              onClick={() => openBookDetails(book)}
            >
              <img src={book.coverImage} alt={book.title} className="book-cover" loading="lazy" />
              
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-category">{book.category}</p>
                
                <div className="book-details">
                  <span>ISBN: {book.isbn}</span>
                  <span>Available: {book.availableCopies}/{book.totalCopies}</span>
                </div>

                {book.description && (
                  <p className="book-description">{book.description.substring(0, 100)}...</p>
                )}

                <div className="book-actions">
                  {user?.role === 'admin' ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(book);
                        }}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(book._id);
                        }}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openBookDetails(book);
                      }}
                      className="btn-details"
                    >
                      View Details
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="no-books">No books found</div>
        )}

        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
              
              <form onSubmit={handleSubmit} className="book-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Author *</label>
                    <input
                      type="text"
                      name="author"
                      value={formData.author}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>ISBN *</label>
                    <input
                      type="text"
                      name="isbn"
                      value={formData.isbn}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Category *</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Publisher</label>
                    <input
                      type="text"
                      name="publisher"
                      value={formData.publisher}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Published Year</label>
                    <input
                      type="number"
                      name="publishedYear"
                      value={formData.publishedYear}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Total Copies *</label>
                    <input
                      type="number"
                      name="totalCopies"
                      value={formData.totalCopies}
                      onChange={handleInputChange}
                      min="1"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Available Copies *</label>
                    <input
                      type="number"
                      name="availableCopies"
                      value={formData.availableCopies}
                      onChange={handleInputChange}
                      min="0"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Shelf</label>
                    <input
                      type="text"
                      name="shelf"
                      value={formData.shelf}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Cover Image URL</label>
                  <input
                    type="url"
                    name="coverImage"
                    value={formData.coverImage}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="modal-actions">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn-cancel">
                    Cancel
                  </button>
                  <button type="submit" className="btn-submit">
                    {editingBook ? 'Update Book' : 'Add Book'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showDetailsModal && selectedBook && (
          <div className="modal-overlay" onClick={closeBookDetails}>
            <div className="modal-content details-modal" onClick={(e) => e.stopPropagation()}>
              <div className="details-layout">
                <img
                  src={selectedBook.coverImage}
                  alt={selectedBook.title}
                  className="details-cover"
                  loading="lazy"
                />

                <div className="details-info">
                  <h2>{selectedBook.title}</h2>
                  <p className="details-author">by {selectedBook.author}</p>

                  <div className="details-meta">
                    <span>Category: {selectedBook.category}</span>
                    <span>ISBN: {selectedBook.isbn}</span>
                    <span>Publisher: {selectedBook.publisher || 'N/A'}</span>
                    <span>Year: {selectedBook.publishedYear || 'N/A'}</span>
                    <span>Shelf: {selectedBook.shelf || 'N/A'}</span>
                    <span>
                      Available: {selectedBook.availableCopies}/{selectedBook.totalCopies}
                    </span>
                  </div>

                  <p className="details-description">
                    {selectedBook.description || 'No description available for this book yet.'}
                  </p>

                  <div className="modal-actions">
                    <button type="button" onClick={closeBookDetails} className="btn-cancel">
                      Close
                    </button>

                    {user?.role !== 'admin' && (
                      <button
                        type="button"
                        onClick={() => handleIssueBook(selectedBook._id)}
                        disabled={!selectedBook.isAvailable}
                        className={selectedBook.isAvailable ? 'btn-submit' : 'btn-disabled'}
                      >
                        {selectedBook.isAvailable ? 'Issue This Book' : 'Not Available'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Books;
