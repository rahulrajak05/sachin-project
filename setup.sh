#!/bin/bash
# Quick start script for local development

echo "================================"
echo "User Management System - Quick Start"
echo "================================"
echo ""

# Check Node.js and npm
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Backend setup
echo "📦 Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "   Creating .env from .env.example..."
    cp .env.example .env
    echo "   ⚠️  Edit backend/.env with your MongoDB URI"
fi

if [ ! -d "node_modules" ]; then
    echo "   Installing dependencies..."
    npm install > /dev/null 2>&1
fi

echo "✓ Backend ready"
echo ""

# Frontend setup
echo "📦 Setting up frontend..."
cd ../frontend

if [ ! -f ".env" ]; then
    echo "   Creating .env from .env.example..."
    cp .env.example .env
fi

if [ ! -d "node_modules" ]; then
    echo "   Installing dependencies..."
    npm install > /dev/null 2>&1
fi

echo "✓ Frontend ready"
echo ""

echo "================================"
echo "✅ Setup complete!"
echo "================================"
echo ""
echo "📝 Next steps:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  npm run seed    # (Optional: seed demo users)"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:5173"
echo ""
echo "🔐 Demo Credentials:"
echo "  Admin:   admin@example.com / admin123456"
echo "  Manager: manager@example.com / manager123456"
echo "  User:    user1@example.com / user123456"
echo ""
