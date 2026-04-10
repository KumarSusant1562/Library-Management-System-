const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Book = require('../models/Book');
const { protect } = require('../middleware/auth');

// @route   GET /api/recommendations/:userId
// @desc    Get book recommendations for user
// @access  Private
router.get('/:userId', protect, async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? req.params.userId : req.user._id;
    
    const user = await User.findById(userId).populate('readingHistory.book');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get categories from user's reading history
    const readCategories = user.readingHistory.map(item => item.category);
    const categoryCounts = {};
    
    readCategories.forEach(cat => {
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    // Sort categories by frequency
    const sortedCategories = Object.keys(categoryCounts)
      .sort((a, b) => categoryCounts[b] - categoryCounts[a]);

    // Get books from favorite categories that user hasn't read
    const readBookIds = user.readingHistory.map(item => item.book?._id).filter(Boolean);
    const borrowedBookIds = user.borrowedBooks;
    const excludedBookIds = [...readBookIds, ...borrowedBookIds];

    let recommendations = [];

    // Get books from user's preferred categories
    if (sortedCategories.length > 0) {
      recommendations = await Book.find({
        category: { $in: sortedCategories },
        _id: { $nin: excludedBookIds },
        isAvailable: true
      })
      .sort({ rating: -1 })
      .limit(10);
    }

    // If not enough recommendations, add popular books
    if (recommendations.length < 10) {
      const popularBooks = await Book.find({
        _id: { $nin: [...excludedBookIds, ...recommendations.map(b => b._id)] },
        isAvailable: true
      })
      .sort({ rating: -1 })
      .limit(10 - recommendations.length);

      recommendations = [...recommendations, ...popularBooks];
    }

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
