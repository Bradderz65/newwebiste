#!/bin/bash

# Business Website Launch Script
# Production-ready Next.js website for Nexus Solutions

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║          NEXUS SOLUTIONS - WEBSITE LAUNCHER               ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: package.json not found!${NC}"
    echo "Please run this script from the business-website directory."
    exit 1
fi

# Check Node.js version
echo -e "${BLUE}Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed!${NC}"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${YELLOW}Warning: Node.js 18+ recommended. Current: $(node -v)${NC}"
fi

# Install dependencies if needed
if [ ! -d "node_modules" ] || [ "package.json" -nt "node_modules" ]; then
    echo -e "${BLUE}Installing dependencies...${NC}"
    npm install
fi

# Check for .env.local
if [ ! -f ".env.local" ]; then
    echo -e "${BLUE}Creating .env.local...${NC}"
    cat > .env.local << EOF
# Development environment variables
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EOF
fi

echo ""
echo -e "${GREEN}✓ Dependencies ready${NC}"
echo ""

# Ask user what they want to do
echo "Select an option:"
echo "  1) Development server (hot reload)"
echo "  2) Production build + start"
echo "  3) Build only"
echo "  4) Export static site"
echo ""
read -p "Enter choice [1-4]: " choice

case $choice in
    1)
        echo ""
        echo -e "${GREEN}Starting development server...${NC}"
        echo -e "${YELLOW}The website will be available at: http://localhost:3000${NC}"
        echo -e "${YELLOW}Press Ctrl+C to stop${NC}"
        echo ""
        npm run dev
        ;;
    2)
        echo ""
        echo -e "${BLUE}Building for production...${NC}"
        npm run build
        echo ""
        echo -e "${GREEN}✓ Build complete!${NC}"
        echo -e "${YELLOW}Starting production server...${NC}"
        echo ""
        npm start
        ;;
    3)
        echo ""
        echo -e "${BLUE}Building for production...${NC}"
        npm run build
        echo ""
        echo -e "${GREEN}✓ Build complete!${NC}"
        echo "Build output is in the 'out' or '.next' directory."
        ;;
    4)
        echo ""
        echo -e "${BLUE}Exporting static site...${NC}"
        npm run build
        echo ""
        echo -e "${GREEN}✓ Static export complete!${NC}"
        echo "Static files are in the 'out' directory."
        ;;
    *)
        echo -e "${RED}Invalid option${NC}"
        exit 1
        ;;
esac
