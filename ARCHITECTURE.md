# 🏗️ Library Management System - Architecture & Features

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (React.js Frontend)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Login   │  │ Register │  │Dashboard │  │  Books   │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
│                                                                 │
│  ┌──────────┐  ┌──────────────────┐  ┌──────────────────┐    │
│  │ My Books │  │  Transactions    │  │  Navbar (Global) │    │
│  └──────────┘  └──────────────────┘  └──────────────────┘    │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                      CONTEXT API                                │
│              (AuthContext - Global State)                       │
├─────────────────────────────────────────────────────────────────┤
│                    AXIOS HTTP CLIENT                            │
│           (API Calls + JWT Token Injection)                     │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    HTTP REST API Calls
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND SERVER                             │
│                   (Node.js + Express)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────┐        │
│  │           MIDDLEWARE LAYER                         │        │
│  │  • CORS               • JSON Parser                │        │
│  │  • JWT Verification   • Role Authorization         │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                 │
│  ┌────────────────────────────────────────────────────┐        │
│  │              ROUTE HANDLERS                        │        │
│  │                                                     │        │
│  │  /api/auth           /api/books                    │        │
│  │  • register          • list (GET)                  │        │
│  │  • login             • create (POST)               │        │
│  │  • me                • update (PUT)                │        │
│  │                      • delete (DELETE)             │        │
│  │                                                     │        │
│  │  /api/transactions   /api/recommendations          │        │
│  │  • issue             • get by user                 │        │
│  │  • return                                          │        │
│  │  • list                                            │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                 │
│  ┌────────────────────────────────────────────────────┐        │
│  │           BUSINESS LOGIC                           │        │
│  │  • Password Hashing    • Fine Calculation          │        │
│  │  • Token Generation    • Availability Tracking     │        │
│  │  • Recommendations     • Overdue Detection         │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    Mongoose ODM Layer
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      MONGODB DATABASE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │    Users     │  │    Books     │  │ Transactions │         │
│  │              │  │              │  │              │         │
│  │ • _id        │  │ • _id        │  │ • _id        │         │
│  │ • name       │  │ • title      │  │ • book       │         │
│  │ • email      │  │ • author     │  │ • user       │         │
│  │ • password   │  │ • isbn       │  │ • issueDate  │         │
│  │ • role       │  │ • category   │  │ • dueDate    │         │
│  │ • borrowed   │  │ • available  │  │ • returnDate │         │
│  │ • history    │  │ • copies     │  │ • status     │         │
│  │              │  │ • rating     │  │ • fine       │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌──────────────┐
│  User Login  │
└──────┬───────┘
       │
       ↓
┌─────────────────────────┐
│ Enter Email & Password  │
└──────────┬──────────────┘
           │
           ↓ POST /api/auth/login
┌──────────────────────────┐
│  Backend Receives Data   │
└──────────┬───────────────┘
           │
           ↓
┌──────────────────────────┐
│  Find User by Email      │
└──────────┬───────────────┘
           │
           ↓
┌──────────────────────────┐
│ Compare Password (bcrypt)│
└──────────┬───────────────┘
           │
           ↓
    ┌──────┴──────┐
    │   Match?    │
    └──┬──────┬───┘
       │      │
     YES      NO
       │      │
       │      ↓
       │  ┌──────────────┐
       │  │ Return Error │
       │  └──────────────┘
       │
       ↓
┌──────────────────┐
│ Generate JWT     │
│ (id, role, exp)  │
└────────┬─────────┘
         │
         ↓
┌────────────────────┐
│ Return Token +     │
│ User Data          │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Store in           │
│ localStorage       │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Redirect to        │
│ Dashboard          │
└────────────────────┘
```

---

## 📚 Book Issue Flow

```
┌──────────────────┐
│ User Clicks      │
│ "Issue Book"     │
└────────┬─────────┘
         │
         ↓ POST /api/transactions/issue
┌──────────────────────┐
│ Check JWT Token      │
└────────┬─────────────┘
         │
         ↓
┌──────────────────────┐
│ Verify User Auth     │
└────────┬─────────────┘
         │
         ↓
┌──────────────────────┐
│ Check Book           │
│ Availability         │
└────────┬─────────────┘
         │
         ↓
    ┌────┴─────┐
    │Available?│
    └────┬──┬──┘
         │  │
       YES  NO
         │  │
         │  ↓
         │ ┌───────────────┐
         │ │ Return Error  │
         │ │ "Not Avail."  │
         │ └───────────────┘
         │
         ↓
┌────────────────────┐
│ Create Transaction │
│ • Book ID          │
│ • User ID          │
│ • Issue Date       │
│ • Due Date (+14d)  │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Update Book        │
│ availableCopies--  │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Add to User's      │
│ borrowedBooks[]    │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Return Success     │
│ with Transaction   │
└────────┬───────────┘
         │
         ↓
┌────────────────────┐
│ Update UI          │
│ Show in My Books   │
└────────────────────┘
```

---

## 🎯 Recommendation Algorithm

```
┌──────────────────────┐
│ User visits          │
│ Dashboard            │
└──────────┬───────────┘
           │
           ↓ GET /api/recommendations/:userId
┌──────────────────────┐
│ Get User's Reading   │
│ History              │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Extract Categories   │
│ from Read Books      │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Count Category       │
│ Frequency            │
│ Fiction: 5           │
│ Tech: 3              │
│ History: 2           │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Sort by Frequency    │
│ [Fiction, Tech, Hist]│
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Find Books in These  │
│ Categories           │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Exclude:             │
│ • Already Read       │
│ • Currently Borrowed │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Sort by Rating       │
│ (Highest First)      │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Take Top 10          │
└──────────┬───────────┘
           │
           ↓
    ┌──────┴──────┐
    │ Enough?     │
    └──┬──────┬───┘
       │      │
     YES      NO
       │      │
       │      ↓
       │  ┌─────────────────┐
       │  │ Add Popular     │
       │  │ Books (by rating)│
       │  └────────┬────────┘
       │           │
       ↓           ↓
┌──────────────────────┐
│ Return               │
│ Recommendations      │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│ Display on Dashboard │
└──────────────────────┘
```

---

## 🎨 UI Component Hierarchy

```
App
├── AuthContext Provider
│   └── Router
│       ├── Login Page
│       ├── Register Page
│       └── Protected Routes
│           ├── Dashboard
│           │   ├── Navbar
│           │   ├── Stats Cards (4)
│           │   ├── Recommendations Grid
│           │   └── Recent Activity List
│           │
│           ├── Books
│           │   ├── Navbar
│           │   ├── Search Bar
│           │   ├── Category Filter
│           │   ├── Add Book Button (Admin)
│           │   ├── Book Grid
│           │   │   └── Book Cards
│           │   │       ├── Cover Image
│           │   │       ├── Book Info
│           │   │       └── Action Buttons
│           │   └── Add/Edit Modal (Admin)
│           │
│           ├── My Books
│           │   ├── Navbar
│           │   ├── Currently Borrowed Section
│           │   │   └── Book Items with Return Button
│           │   └── Reading History Section
│           │       └── History Items
│           │
│           └── Transactions (Admin)
│               ├── Navbar
│               ├── Filter Buttons
│               └── Transaction Table
│                   └── Transaction Rows
```

---

## 🔄 State Management Flow

```
┌─────────────────────────────────────┐
│         AuthContext                 │
│  ┌───────────────────────────────┐  │
│  │  State:                       │  │
│  │  • user (null | User Object)  │  │
│  │  • loading (boolean)          │  │
│  │                               │  │
│  │  Methods:                     │  │
│  │  • login(email, password)     │  │
│  │  • register(userData)         │  │
│  │  • logout()                   │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
                 ↓
        Available to all components
                 ↓
┌─────────────┬────────────┬────────────┐
│  Dashboard  │   Books    │  My Books  │
│  useContext │ useContext │ useContext │
│  (AuthCtx)  │ (AuthCtx)  │ (AuthCtx)  │
└─────────────┴────────────┴────────────┘
```

---

## 📊 Data Models Relationship

```
┌────────────────┐
│     User       │
│                │
│ • borrowedBooks│────┐
│   (Array)      │    │  References
│                │    │
│ • readingHistory│   │
│   (Array)      │    │
└────────────────┘    │
                      │
                      ↓
              ┌───────────────┐
              │     Book      │
              │               │
              │ • totalCopies │
              │ • availCopies │
              └───────┬───────┘
                      │
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ↓                           ↓
┌────────────────┐          ┌────────────────┐
│  Transaction   │          │  Transaction   │
│                │          │                │
│ • user    ─────┼──────────┼──→ User._id    │
│ • book    ─────┼──────────┼──→ Book._id    │
│ • issueDate    │          │                │
│ • dueDate      │          │                │
│ • returnDate   │          │                │
│ • status       │          │                │
│ • fine         │          │                │
└────────────────┘          └────────────────┘
```

---

## 🚀 Request/Response Cycle

```
Browser                 Frontend              Backend             Database
  │                        │                     │                   │
  │  User Action           │                     │                   │
  ├────────────────────────>                     │                   │
  │                        │                     │                   │
  │                        │  API Call + JWT     │                   │
  │                        ├─────────────────────>                   │
  │                        │                     │                   │
  │                        │                     │  Verify Token     │
  │                        │                     │                   │
  │                        │                     │  Query/Update     │
  │                        │                     ├───────────────────>
  │                        │                     │                   │
  │                        │                     │  Data Result      │
  │                        │                     <───────────────────┤
  │                        │                     │                   │
  │                        │  JSON Response      │                   │
  │                        <─────────────────────┤                   │
  │                        │                     │                   │
  │  Update UI             │                     │                   │
  <────────────────────────┤                     │                   │
  │                        │                     │                   │
```

---

## 🎯 Feature Access Matrix

| Feature | Admin | Member |
|---------|-------|--------|
| View Books | ✅ | ✅ |
| Search Books | ✅ | ✅ |
| Filter Books | ✅ | ✅ |
| Add Books | ✅ | ❌ |
| Edit Books | ✅ | ❌ |
| Delete Books | ✅ | ❌ |
| Issue Book (Self) | ✅ | ✅ |
| Issue Book (Others) | ✅ | ❌ |
| Return Book | ✅ | ✅ |
| View Own Transactions | ✅ | ✅ |
| View All Transactions | ✅ | ❌ |
| View Dashboard | ✅ | ✅ |
| Get Recommendations | ✅ | ✅ |

---

**This architecture ensures:**
- ✅ Scalability
- ✅ Maintainability
- ✅ Security
- ✅ Performance
- ✅ Clear separation of concerns
