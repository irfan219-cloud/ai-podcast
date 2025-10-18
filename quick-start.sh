#!/bin/bash

# PaerPodcast Quick Start Script
# This script sets up and launches the entire platform

echo "
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🎧 PAERPODCAST - QUICK START                       ║
║   Setting up your hackathon-winning platform...      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${BLUE}📦 Installing dependencies...${NC}"

# Install root dependencies
echo -e "${GREEN}→ Installing root dependencies...${NC}"
npm install

# Install frontend dependencies
echo -e "${GREEN}→ Installing frontend dependencies...${NC}"
cd frontend
npm install
cd ..

# Install backend dependencies
echo -e "${GREEN}→ Installing backend dependencies...${NC}"
cd backend
npm install
cd ..

# Create necessary directories
echo -e "${BLUE}📁 Creating storage directories...${NC}"
mkdir -p storage/uploads
mkdir -p storage/projects
mkdir -p logs

# Check if .env exists
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from example...${NC}"
    cat > .env << EOF
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
OPENAI_API_KEY=your_openai_api_key_here
LOG_LEVEL=info
EOF
    echo -e "${GREEN}✓ Created .env file. Please add your OpenAI API key.${NC}"
fi

echo -e "
${GREEN}
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   ✅ SETUP COMPLETE!                                  ║
║                                                       ║
║   Your PaerPodcast platform is ready to launch!      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝

${BLUE}🚀 To start the application:${NC}

   npm run dev

${BLUE}📱 Then open your browser:${NC}

   Frontend: http://localhost:3000
   Backend:  http://localhost:5000

${BLUE}📚 For more information:${NC}

   - README.md
   - FINAL_SETUP.md
   - HACKATHON_ROADMAP.md

${GREEN}Good luck with your hackathon! 🏆${NC}
"
