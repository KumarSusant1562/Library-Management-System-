# Library Management System - Complete Documentation

## 📚 Project Overview

A full-stack library management system built with React.js, Node.js, Express.js, and MongoDB. This application provides comprehensive book inventory management, user authentication, book issuing/returning functionality, and a smart recommendation system.

## ✨ Features

### Core Features
- ✅ **User Authentication** - JWT-based secure authentication
- ✅ **Role-Based Access Control** - Admin and Member roles with different permissions
- ✅ **Book Inventory Management** - Add, edit, delete, and search books
- ✅ **Issue & Return Books** - Track book borrowing with due dates
- ✅ **Transaction Management** - View all active transactions and history
- ✅ **Book Recommendations** - AI-powered recommendations based on reading history
- ✅ **Overdue Tracking** - Automatic fine calculation for overdue books
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices

### User Roles

#### Admin
- Manage book inventory (Add/Edit/Delete books)
- View all transactions
- Issue books to members
- Monitor overdue books and fines

#### Member
- Browse and search books
- Issue books (self-service)
- Return books
- View personal borrowing history
- Get personalized book recommendations

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling with modern gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
Library Management/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Book.js               # Book schema
│   │   └── Transaction.js        # Transaction schema
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── books.js              # Book management routes
│   │   ├── transactions.js       # Transaction routes
│   │   └── recommendations.js    # Recommendation routes
│   ├── middleware/
│   │   └── auth.js               # Authentication middleware
│   ├── .env                      # Environment variables
│   ├── server.js                 # Server entry point
│   ├── seed.js                   # Database seeder
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js          # Axios configuration
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js    # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Books.js
│   │   │   ├── MyBooks.js
│   │   │   ├── Transactions.js
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Books.css
│   │   │   ├── MyBooks.css
│   │   │   └── Transactions.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── README.md
├── DOCUMENTATION.md
├── setup.bat                     # Windows setup script
├── setup.sh                      # Linux/Mac setup script
├── run.bat                       # Windows run script
└── run.sh                        # Linux/Mac run script
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (running locally or cloud instance)
- **npm** or **yarn**

### Installation

#### Option 1: Using Setup Scripts (Recommended)

**Windows:**
```bash
setup.bat
```

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

#### Option 2: Manual Setup

1. **Clone or navigate to the project**
```bash
cd "Library Management"
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Configure Environment Variables**
Update `backend/.env` with your MongoDB URI:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/library-management
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

4. **Seed the Database**
```bash
node seed.js
```

5. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

#### Option 1: Using Run Scripts

**Windows:**
```bash
run.bat
```

**Linux/Mac:**
```bash
chmod +x run.sh
./run.sh
```

#### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Accessing the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 🔑 Default Login Credentials

```
Admin Account:
Email: admin@library.com
Password: admin123

Member Account:
Email: member@library.com
Password: member123
```

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
GET    /api/auth/me            # Get current user
```

### Books
```
GET    /api/books              # Get all books (with filters)
GET    /api/books/:id          # Get single book
POST   /api/books              # Add new book (Admin only)
PUT    /api/books/:id          # Update book (Admin only)
DELETE /api/books/:id          # Delete book (Admin only)
```

### Transactions
```
POST   /api/transactions/issue        # Issue a book
POST   /api/transactions/return       # Return a book
GET    /api/transactions/my           # Get user's transactions
GET    /api/transactions/user/:id     # Get user transactions (Admin)
GET    /api/transactions/active       # Get all active transactions (Admin)
```

### Recommendations
```
GET    /api/recommendations/:userId   # Get book recommendations
```

## 💾 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/member),
  phone: String,
  address: String,
  membershipDate: Date,
  isActive: Boolean,
  borrowedBooks: [ObjectId],
  readingHistory: [{
    book: ObjectId,
    category: String,
    returnedAt: Date
  }]
}
```

### Book
```javascript
{
  title: String,
  author: String,
  isbn: String (unique),
  category: String,
  description: String,
  publisher: String,
  publishedYear: Number,
  totalCopies: Number,
  availableCopies: Number,
  shelf: String,
  coverImage: String,
  rating: Number,
  tags: [String],
  isAvailable: Boolean
}
```

### Transaction
```javascript
{
  book: ObjectId,
  user: ObjectId,
  issueDate: Date,
  dueDate: Date,
  returnDate: Date,
  status: String (issued/returned/overdue),
  fine: Number,
  remarks: String
}
```

## 🎨 Features in Detail

### 1. Book Recommendation System
The system analyzes user's reading history and provides personalized recommendations:
- Tracks categories of books previously read
- Recommends books from favorite categories
- Filters out already read or currently borrowed books
- Falls back to popular books for new users

### 2. Fine Calculation
- Automatically calculates fines for overdue books
- $2 per day overdue
- Updates transaction status to "overdue"
- Displays fine amount in transactions

### 3. Search and Filter
- Search books by title, author, or ISBN
- Filter by category
- Filter by availability
- Real-time search results

### 4. Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly UI elements
- Optimized images and performance

## 🔒 Security Features

- **Password Hashing** - Using bcryptjs
- **JWT Tokens** - Secure authentication
- **Protected Routes** - Frontend and backend validation
- **Role-Based Access** - Admin and Member permissions
- **Input Validation** - Server-side validation
- **CORS Configuration** - Controlled cross-origin requests

## 🎯 User Journey

### Member Journey
1. Register/Login
2. Browse books in catalog
3. Search for specific books
4. Issue a book
5. View borrowed books in "My Books"
6. Return books when done
7. View reading history
8. Get personalized recommendations

### Admin Journey
1. Login with admin credentials
2. View dashboard with statistics
3. Add/Edit/Delete books
4. View all active transactions
5. Monitor overdue books
6. Manage user transactions

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
```
Error: Port 3000/5000 is already in use
```
**Solution:** Kill the process or change the port
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution:** Reinstall dependencies
```bash
npm install
```

## 📈 Future Enhancements

- [ ] Book reviews and ratings
- [ ] Email notifications for due dates
- [ ] Advanced search with multiple filters
- [ ] Book reservation system
- [ ] QR code for book check-in/out
- [ ] Reading statistics and analytics
- [ ] Export reports (PDF/Excel)
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Social features (share reading lists)

## 📝 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using React, Node.js, Express, and MongoDB**
