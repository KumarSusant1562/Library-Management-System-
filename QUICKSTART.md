# 🚀 Quick Start Guide - Library Management System

## Step-by-Step Setup (5 minutes)

### 1️⃣ Install Prerequisites

**Install Node.js:**
- Download from: https://nodejs.org/ (LTS version recommended)
- Verify installation: `node --version` and `npm --version`

**Install MongoDB:**
- Windows: https://www.mongodb.com/try/download/community
- Mac: `brew install mongodb-community`
- Linux: `sudo apt-get install mongodb`

**Start MongoDB:**
- Windows: `net start MongoDB` (or MongoDB Compass)
- Mac: `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

### 2️⃣ Setup Project

Open terminal in project folder and run:

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- Install all dependencies (backend + frontend)
- Create sample books and users in database
- Set up everything automatically

### 3️⃣ Start Application

**Windows:**
```bash
run.bat
```

**Mac/Linux:**
```bash
chmod +x run.sh
./run.sh
```

OR start manually in 2 separate terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

### 4️⃣ Access Application

Open your browser and go to:
```
http://localhost:3000
```

### 5️⃣ Login

Use these credentials:

**Admin Account (Full Access):**
```
Email: admin@library.com
Password: admin123
```

**Member Account (Regular User):**
```
Email: member@library.com
Password: member123
```

---

## 🎯 What to Try First

### As Admin:
1. ✅ Login with admin credentials
2. ✅ View dashboard with statistics
3. ✅ Go to "Books" and add a new book
4. ✅ Edit or delete existing books
5. ✅ Go to "Transactions" to see all library activity

### As Member:
1. ✅ Login with member credentials
2. ✅ Browse books in the catalog
3. ✅ Search for a specific book
4. ✅ Issue a book
5. ✅ Go to "My Books" to see borrowed books
6. ✅ Return a book
7. ✅ Check recommendations based on your reading

---

## 📱 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Login | `/login` | User authentication |
| Register | `/register` | Create new account |
| Dashboard | `/dashboard` | Overview & recommendations |
| Books | `/books` | Browse & manage catalog |
| My Books | `/my-books` | Personal borrowed books |
| Transactions | `/transactions` | All library transactions (Admin only) |

---

## ⚡ Quick Tips

- **Search Books:** Use the search bar on Books page
- **Filter by Category:** Select category from dropdown
- **Issue Book:** Click "Issue Book" button (Members)
- **Add Book:** Click "+ Add Book" button (Admin only)
- **Return Book:** Go to My Books → Click "Return Book"
- **View Recommendations:** Check Dashboard for personalized suggestions

---

## 🔧 Troubleshooting

**Can't connect to MongoDB?**
```bash
# Check if MongoDB is running
# Windows: services.msc → look for MongoDB
# Mac: brew services list
# Linux: sudo systemctl status mongod
```

**Port already in use?**
```bash
# Change port in backend/.env
PORT=5001
```

**Dependencies error?**
```bash
# Delete node_modules and reinstall
cd backend
rm -rf node_modules
npm install

cd ../frontend
rm -rf node_modules
npm install
```

---

## 📞 Need Help?

Check the full documentation: `DOCUMENTATION.md`

---

**You're all set! Enjoy managing your library! 📚**
