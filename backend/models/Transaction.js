const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  issueDate: {
    type: Date,
    default: Date.now
  },
  dueDate: {
    type: Date,
    required: true
  },
  returnDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['issued', 'returned', 'overdue'],
    default: 'issued'
  },
  fine: {
    type: Number,
    default: 0
  },
  remarks: {
    type: String
  }
}, {
  timestamps: true
});

// Calculate fine for overdue books
transactionSchema.methods.calculateFine = function() {
  if (this.status === 'returned' || !this.dueDate) {
    return 0;
  }
  
  const today = new Date();
  const dueDate = new Date(this.dueDate);
  
  if (today > dueDate) {
    const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    this.fine = daysOverdue * 2; // $2 per day
    this.status = 'overdue';
  }
  
  return this.fine;
};

module.exports = mongoose.model('Transaction', transactionSchema);
