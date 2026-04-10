# Library Management System

A full-stack library management system with React frontend, Node.js/Express backend, and MongoDB database.

## Features

- 📚 Book Inventory Management
- 📖 Issue & Return Books
- 👥 User Roles (Admin / Member)
- 🔐 JWT Authentication
- 🎯 Book Recommendation System
- 🎨 Modern UI/UX

## Tech Stack

**Frontend:**
- React.js
- React Router
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB connection string

4. Start the server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on http://localhost:3000

## Default Admin Credentials

- Email: admin@library.com
- Password: admin123

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Books
- GET `/api/books` - Get all books
- GET `/api/books/:id` - Get book by ID
- POST `/api/books` - Add new book (Admin only)
- PUT `/api/books/:id` - Update book (Admin only)
- DELETE `/api/books/:id` - Delete book (Admin only)

### Transactions
- POST `/api/transactions/issue` - Issue a book
- POST `/api/transactions/return` - Return a book
- GET `/api/transactions/user/:userId` - Get user transactions
- GET `/api/transactions/active` - Get active transactions

### Recommendations
- GET `/api/recommendations/:userId` - Get book recommendations for user

## User Roles

- **Admin**: Full access to manage books, users, and view all transactions
- **Member**: Can browse books, issue/return books, view personal history

## License

MIT
