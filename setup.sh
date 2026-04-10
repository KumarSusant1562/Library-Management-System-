#!/bin/bash

echo "=========================================="
echo " Library Management System - Setup"
echo "=========================================="
echo ""

echo "[1/4] Setting up Backend..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Error installing backend dependencies"
    exit 1
fi

echo ""
echo "[2/4] Setting up Frontend..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Error installing frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "[3/4] MongoDB Setup"
echo "Please ensure MongoDB is running on mongodb://localhost:27017"
echo "If using a different MongoDB URI, update backend/.env file"
echo ""

echo "[4/4] Seeding Database with sample data..."
cd backend
node seed.js
if [ $? -ne 0 ]; then
    echo "Warning: Database seeding failed. Make sure MongoDB is running."
    echo "You can run 'node seed.js' manually later in the backend folder."
fi

cd ..

echo ""
echo "=========================================="
echo " Setup Complete!"
echo "=========================================="
echo ""
echo "To start the application:"
echo "  1. Start Backend:  cd backend && npm run dev"
echo "  2. Start Frontend: cd frontend && npm start"
echo ""
echo "Or use the run.sh script to start both servers"
echo ""
echo "Default Login Credentials:"
echo "  Admin:  admin@library.com / admin123"
echo "  Member: member@library.com / member123"
echo ""
