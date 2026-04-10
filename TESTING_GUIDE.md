# 🧪 Testing Guide - Library Management System

## Quick Test Scenarios

Follow these scenarios to test all features of the application.

---

## ✅ Scenario 1: Admin Complete Workflow (10 minutes)

### Step 1: Login as Admin
1. Open http://localhost:3000
2. Login with:
   - Email: `admin@library.com`
   - Password: `admin123`
3. ✅ Should redirect to Dashboard

### Step 2: Explore Dashboard
1. View statistics cards showing:
   - Total Books
   - Available Books
   - Books Borrowed
   - Overdue Books
2. Scroll down to see:
   - Recommended Books (4 cards)
   - Recent Activity (5 transactions)
3. ✅ All data should display correctly

### Step 3: Browse Books
1. Click "Books" in navigation
2. You should see 10 books in a grid
3. Try search: Type "1984"
4. ✅ Should filter to show only "1984" by George Orwell
5. Clear search and try category filter: Select "Fiction"
6. ✅ Should show only fiction books

### Step 4: Add a New Book
1. Click "+ Add Book" button
2. Fill in the form:
   ```
   Title: The Catcher in the Rye
   Author: J.D. Salinger
   ISBN: 978-0-316-76948-0
   Category: Fiction
   Description: Story of teenage rebellion
   Publisher: Little, Brown and Company
   Published Year: 1951
   Total Copies: 3
   Available Copies: 3
   Shelf: A-20
   Cover Image: https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400
   ```
3. Click "Add Book"
4. ✅ Modal should close and new book should appear in grid

### Step 5: Edit a Book
1. Click "Edit" on any book
2. Change "Available Copies" to a different number
3. Click "Update Book"
4. ✅ Changes should be saved and displayed

### Step 6: View All Transactions
1. Click "Transactions" in navigation
2. View all active transactions in table format
3. Try filter buttons: "All", "Issued", "Overdue"
4. ✅ Transactions should filter correctly

### Step 7: Issue a Book to Yourself
1. Go to "Books"
2. Click "Issue Book" on any available book
3. ✅ Book's available count should decrease
4. Go to "My Books"
5. ✅ Book should appear in "Currently Borrowed" section

### Step 8: Return a Book
1. In "My Books" page
2. Click "Return Book" on a borrowed book
3. Confirm the return
4. ✅ Book should move to "Reading History"
5. Go to "Books"
6. ✅ Available count should increase

### Step 9: Delete a Book
1. Go to "Books"
2. Click "Delete" on the book you added
3. Confirm deletion
4. ✅ Book should be removed from grid

### Step 10: Logout
1. Click "Logout" button
2. ✅ Should redirect to login page

---

## ✅ Scenario 2: Member Complete Workflow (8 minutes)

### Step 1: Register New Account
1. Open http://localhost:3000
2. Click "Register here"
3. Fill in the form:
   ```
   Full Name: Test User
   Email: test@library.com
   Password: test123
   Confirm Password: test123
   Phone: 555-1234
   Address: 123 Test St
   ```
4. Click "Create Account"
5. ✅ Should auto-login and redirect to Dashboard

### Step 2: Explore Dashboard
1. View your stats (all should be 0 for new user)
2. Check recommendations section
3. ✅ Should show popular books (no reading history yet)

### Step 3: Browse and Search Books
1. Click "Books"
2. Browse the catalog
3. Search for "Clean Code"
4. ✅ Should show the technology book

### Step 4: Issue Multiple Books
1. Issue "Clean Code"
2. Issue "The Hobbit"
3. Issue "Atomic Habits"
4. ✅ Each should show success message

### Step 5: View My Books
1. Click "My Books"
2. Check "Currently Borrowed" section
3. ✅ Should show 3 books with:
   - Issue Date
   - Due Date (14 days from issue)
   - No fine yet

### Step 6: Try to Issue Same Book Again
1. Go to "Books"
2. Try to issue a book you already have
3. ✅ Should show error "You already have this book issued"

### Step 7: Return a Book
1. Go to "My Books"
2. Click "Return Book" on "Atomic Habits"
3. Confirm
4. ✅ Should move to Reading History

### Step 8: Check Recommendations
1. Go to "Dashboard"
2. Check recommendations
3. ✅ Should now show books from categories you borrowed
   (Technology, Fantasy, Self-Help)

### Step 9: Try Admin Features (Should Fail)
1. Try to access: http://localhost:3000/transactions
2. ✅ Navigation shouldn't show "Transactions"
3. On "Books" page
4. ✅ Should NOT see "Add Book", "Edit", or "Delete" buttons
5. ✅ Should only see "Issue Book" buttons

### Step 10: Logout
1. Click "Logout"
2. ✅ Should redirect to login page

---

## ✅ Scenario 3: Authentication & Security Tests

### Test 1: Invalid Login
1. Try login with:
   - Email: `wrong@email.com`
   - Password: `wrongpass`
2. ✅ Should show error "Invalid email or password"

### Test 2: Password Mismatch on Register
1. Go to Register page
2. Enter different passwords in Password and Confirm Password
3. ✅ Should show error "Passwords do not match"

### Test 3: Short Password
1. Try to register with password "123"
2. ✅ Should show error "Password must be at least 6 characters"

### Test 4: Duplicate Email
1. Try to register with existing email: `admin@library.com`
2. ✅ Should show error "User already exists"

### Test 5: Protected Routes
1. Logout if logged in
2. Try to access: http://localhost:3000/dashboard
3. ✅ Should auto-redirect to login page

### Test 6: Token Expiration
1. Login
2. Open Browser DevTools → Application/Storage → Local Storage
3. Delete the "token" key
4. Try to navigate to any page
5. ✅ Should redirect to login

---

## ✅ Scenario 4: Advanced Feature Tests

### Test 1: Overdue Books (Manual Date Check)
1. Login as Admin
2. Check database for transactions with past due dates
3. Go to "Transactions"
4. ✅ Overdue books should show:
   - Red highlight
   - "Overdue" status badge
   - Fine amount calculated

### Test 2: Book Availability
1. Note a book with 1 available copy
2. Issue that book
3. ✅ Available copies should show 0/X
4. ✅ "Issue Book" button should show "Not Available" and be disabled
5. Return the book
6. ✅ Should become available again

### Test 3: Category Filtering
1. Go to "Books"
2. Select "Technology" category
3. ✅ Should show only tech books
4. Select "All Categories"
5. ✅ Should show all books again

### Test 4: Search Functionality
1. Search by title: "Harry Potter"
2. ✅ Should find the book
3. Search by author: "Tolkien"
4. ✅ Should find "The Hobbit"
5. Search by ISBN: "978-0-06-112008-4"
6. ✅ Should find "To Kill a Mockingbird"

### Test 5: Recommendations Logic
1. Login as a user who borrowed:
   - 3 Fiction books
   - 2 Technology books
2. Go to Dashboard
3. ✅ Recommendations should prioritize:
   - Fiction books first
   - Then Technology books
   - Exclude already borrowed/read books

---

## ✅ Scenario 5: Responsive Design Test

### Test 1: Mobile View (Chrome DevTools)
1. Open DevTools (F12)
2. Click Toggle Device Toolbar (Ctrl+Shift+M)
3. Select "iPhone 12 Pro"
4. Navigate through all pages:
   - Login ✅
   - Dashboard ✅
   - Books ✅
   - My Books ✅
5. Check that:
   - Navigation collapses properly
   - Cards stack vertically
   - Buttons are touch-friendly
   - Forms are usable

### Test 2: Tablet View
1. Select "iPad Air" in DevTools
2. Navigate through pages
3. ✅ Should show intermediate layout
4. ✅ Grid should show 2-3 columns

### Test 3: Desktop View
1. Back to responsive mode or full screen
2. ✅ Should show full 4-column grids
3. ✅ All features visible

---

## ✅ Scenario 6: Data Validation Tests

### Test 1: Add Book with Missing Fields
1. Login as Admin
2. Click "+ Add Book"
3. Leave "Title" empty
4. Try to submit
5. ✅ Should show browser validation error

### Test 2: Negative Copies
1. Try to add book with Available Copies = -1
2. ✅ Form should prevent negative numbers

### Test 3: ISBN Uniqueness
1. Try to add a book with ISBN of existing book
2. ✅ Should show error "Duplicate ISBN"

---

## ✅ Expected Results Summary

### Dashboard
- [ ] Stats display correctly
- [ ] Recommendations load
- [ ] Recent activity shows

### Books Page
- [ ] All books display in grid
- [ ] Search works for title/author/ISBN
- [ ] Category filter works
- [ ] Add book (Admin only)
- [ ] Edit book (Admin only)
- [ ] Delete book (Admin only)
- [ ] Issue book works

### My Books Page
- [ ] Currently borrowed books show
- [ ] Reading history shows
- [ ] Return book works
- [ ] Due dates display
- [ ] Overdue warnings show

### Transactions Page (Admin)
- [ ] All transactions display
- [ ] Filter buttons work
- [ ] Member info shows
- [ ] Overdue highlighting works

### Authentication
- [ ] Login works
- [ ] Register works
- [ ] Logout works
- [ ] Protected routes redirect
- [ ] Role-based access control

### Responsive Design
- [ ] Mobile layout works
- [ ] Tablet layout works
- [ ] Desktop layout works

---

## 🐛 Common Issues & Solutions

### Issue: Books not showing
**Solution:** Check if backend is running and MongoDB is connected

### Issue: "Network Error"
**Solution:** Ensure both frontend (3000) and backend (5000) are running

### Issue: Can't login
**Solution:** Run `node seed.js` in backend folder to recreate users

### Issue: Recommendations empty
**Solution:** Normal for new users - borrow and return books to get recommendations

### Issue: Changes not saving
**Solution:** Check browser console for errors, verify API calls are working

---

## 📝 Testing Checklist

Print this and check off as you test:

**Authentication:**
- [ ] Login with admin
- [ ] Login with member
- [ ] Register new user
- [ ] Logout
- [ ] Invalid credentials error
- [ ] Protected route redirect

**Books (Admin):**
- [ ] View all books
- [ ] Search books
- [ ] Filter by category
- [ ] Add new book
- [ ] Edit existing book
- [ ] Delete book

**Books (Member):**
- [ ] View all books
- [ ] Search books
- [ ] Filter by category
- [ ] Issue book
- [ ] Cannot add/edit/delete

**My Books:**
- [ ] View borrowed books
- [ ] View reading history
- [ ] Return book
- [ ] See due dates
- [ ] See fines (if overdue)

**Transactions (Admin Only):**
- [ ] View all transactions
- [ ] Filter by status
- [ ] See member details
- [ ] See overdue books

**Dashboard:**
- [ ] View statistics
- [ ] See recommendations
- [ ] View recent activity

**Responsive:**
- [ ] Mobile layout
- [ ] Tablet layout
- [ ] Desktop layout

**UI/UX:**
- [ ] Gradient backgrounds
- [ ] Hover effects
- [ ] Smooth animations
- [ ] Color-coded badges
- [ ] Loading states

---

## 🎯 Performance Benchmarks

Expected load times (on localhost):
- Login: < 500ms
- Dashboard load: < 1s
- Books page: < 1s
- Search results: < 300ms
- Issue book: < 500ms
- Return book: < 500ms

---

**Happy Testing! 🚀**

If all tests pass, your Library Management System is production-ready!
