const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Book = require('../models/Book');
const User = require('../models/User');
const { protect, admin } = require('../middleware/auth');

// @route   POST /api/transactions/issue
// @desc    Issue a book
// @access  Private
router.post('/issue', protect, async (req, res) => {
  try {
    const { bookId, userId } = req.body;
    
    // For members, only allow issuing to themselves
    const targetUserId = req.user.role === 'admin' ? userId : req.user._id;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Book not available' });
    }

    // Check if user already has this book
    const existingTransaction = await Transaction.findOne({
      book: bookId,
      user: targetUserId,
      status: 'issued'
    });

    if (existingTransaction) {
      return res.status(400).json({ message: 'You already have this book issued' });
    }

    // Create transaction
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 14 days loan period

    const transaction = await Transaction.create({
      book: bookId,
      user: targetUserId,
      dueDate
    });

    // Update book availability
    book.availableCopies -= 1;
    await book.save();

    // Update user borrowed books
    await User.findByIdAndUpdate(targetUserId, {
      $push: { borrowedBooks: bookId }
    });

    const populatedTransaction = await Transaction.findById(transaction._id)
      .populate('book')
      .populate('user', '-password');

    res.status(201).json(populatedTransaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/transactions/return
// @desc    Return a book
// @access  Private
router.post('/return', protect, async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId).populate('book');
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Calculate fine if overdue
    transaction.calculateFine();
    transaction.returnDate = new Date();
    transaction.status = 'returned';
    await transaction.save();

    // Update book availability
    const book = await Book.findById(transaction.book._id);
    book.availableCopies += 1;
    await book.save();

    // Update user borrowed books and reading history
    await User.findByIdAndUpdate(transaction.user, {
      $pull: { borrowedBooks: transaction.book._id },
      $push: {
        readingHistory: {
          book: transaction.book._id,
          category: book.category,
          returnedAt: new Date()
        }
      }
    });

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/transactions/user/:userId
// @desc    Get user transactions
// @access  Private
router.get('/user/:userId', protect, async (req, res) => {
  try {
    // Members can only view their own transactions
    const userId = req.user.role === 'admin' ? req.params.userId : req.user._id;

    const transactions = await Transaction.find({ user: userId })
      .populate('book')
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/transactions/active
// @desc    Get all active transactions
// @access  Private/Admin
router.get('/active', protect, admin, async (req, res) => {
  try {
    const transactions = await Transaction.find({ status: 'issued' })
      .populate('book')
      .populate('user', '-password')
      .sort({ dueDate: 1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/transactions/my
// @desc    Get current user's transactions
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .populate('book')
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
