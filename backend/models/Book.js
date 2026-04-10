const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  publisher: {
    type: String,
    trim: true
  },
  publishedYear: {
    type: Number
  },
  totalCopies: {
    type: Number,
    required: true,
    default: 1
  },
  availableCopies: {
    type: Number,
    required: true,
    default: 1
  },
  shelf: {
    type: String,
    trim: true
  },
  coverImage: {
    type: String,
    default: 'https://via.placeholder.com/200x300?text=Book+Cover'
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  tags: [String],
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Update availability based on copies
bookSchema.pre('save', function(next) {
  this.isAvailable = this.availableCopies > 0;
  next();
});

module.exports = mongoose.model('Book', bookSchema);
