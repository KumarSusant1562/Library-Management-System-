const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Book = require('./models/Book');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const users = [
  {
    name: 'Admin User',
    email: 'admin@library.com',
    password: 'admin123',
    role: 'admin',
    phone: '123-456-7890',
    address: '123 Admin Street'
  },
  {
    name: 'John Member',
    email: 'member@library.com',
    password: 'member123',
    role: 'member',
    phone: '098-765-4321',
    address: '456 Member Avenue'
  }
];

const books = [
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    category: 'Fiction',
    description: 'A gripping tale of racial injustice and childhood innocence.',
    publisher: 'J. B. Lippincott & Co.',
    publishedYear: 1960,
    totalCopies: 5,
    availableCopies: 5,
    shelf: 'A-12',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
    rating: 4.8
  },
  {
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0-452-28423-4',
    category: 'Fiction',
    description: 'A dystopian social science fiction novel and cautionary tale.',
    publisher: 'Secker & Warburg',
    publishedYear: 1949,
    totalCopies: 4,
    availableCopies: 4,
    shelf: 'A-15',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    rating: 4.7
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-7432-7356-5',
    category: 'Fiction',
    description: 'A story of decadence and excess in the Jazz Age.',
    publisher: 'Charles Scribner\'s Sons',
    publishedYear: 1925,
    totalCopies: 6,
    availableCopies: 6,
    shelf: 'A-18',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    rating: 4.5
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0-13-235088-4',
    category: 'Technology',
    description: 'A handbook of agile software craftsmanship.',
    publisher: 'Prentice Hall',
    publishedYear: 2008,
    totalCopies: 3,
    availableCopies: 3,
    shelf: 'T-05',
    coverImage: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400',
    rating: 4.9
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0-262-03384-8',
    category: 'Technology',
    description: 'Comprehensive introduction to the modern study of computer algorithms.',
    publisher: 'MIT Press',
    publishedYear: 2009,
    totalCopies: 4,
    availableCopies: 4,
    shelf: 'T-10',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400',
    rating: 4.6
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    isbn: '978-0-06-231609-7',
    category: 'History',
    description: 'A brief history of humankind.',
    publisher: 'Harper',
    publishedYear: 2011,
    totalCopies: 5,
    availableCopies: 5,
    shelf: 'H-03',
    coverImage: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    rating: 4.7
  },
  {
    title: 'The Lean Startup',
    author: 'Eric Ries',
    isbn: '978-0-307-88789-4',
    category: 'Business',
    description: 'How today\'s entrepreneurs use continuous innovation.',
    publisher: 'Crown Business',
    publishedYear: 2011,
    totalCopies: 3,
    availableCopies: 3,
    shelf: 'B-07',
    coverImage: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400',
    rating: 4.4
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '978-0-7352-1129-2',
    category: 'Self-Help',
    description: 'An easy and proven way to build good habits.',
    publisher: 'Avery',
    publishedYear: 2018,
    totalCopies: 4,
    availableCopies: 4,
    shelf: 'S-12',
    coverImage: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400',
    rating: 4.8
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '978-0-547-92822-7',
    category: 'Fantasy',
    description: 'A great modern classic and the prelude to The Lord of the Rings.',
    publisher: 'George Allen & Unwin',
    publishedYear: 1937,
    totalCopies: 5,
    availableCopies: 5,
    shelf: 'F-20',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
    rating: 4.9
  },
  {
    title: 'Harry Potter and the Philosopher\'s Stone',
    author: 'J.K. Rowling',
    isbn: '978-0-439-70818-8',
    category: 'Fantasy',
    description: 'The first book in the Harry Potter series.',
    publisher: 'Bloomsbury',
    publishedYear: 1997,
    totalCopies: 6,
    availableCopies: 6,
    shelf: 'F-25',
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400',
    rating: 4.9
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});

    console.log('Cleared existing data');

    // Insert users
    const createdUsers = await User.create(users);
    console.log(`Created ${createdUsers.length} users`);

    // Insert books
    const createdBooks = await Book.create(books);
    console.log(`Created ${createdBooks.length} books`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@library.com / admin123');
    console.log('Member: member@library.com / member123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
