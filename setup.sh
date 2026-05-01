#!/bin/bash

# DevPortfolio Setup Script

echo "╔════════════════════════════════════════════════════════╗"
echo "║       DevPortfolio - Setup & Installation             ║"
echo "╚════════════════════════════════════════════════════════╝"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create logs directory
echo ""
echo "📁 Creating logs directory..."
mkdir -p logs
echo "✅ Logs directory created"

# Display startup instructions
echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║          ✨ Setup Complete! Next Steps:               ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""
echo "1. Start the backend server:"
echo "   npm start"
echo ""
echo "2. Open in your browser:"
echo "   http://localhost:3000"
echo ""
echo "3. For development (with auto-reload):"
echo "   npm run dev"
echo ""
echo "4. Check API health:"
echo "   http://localhost:3000/api/health"
echo ""
echo "Happy coding! 🚀"
