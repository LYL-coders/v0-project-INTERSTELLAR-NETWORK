#!/bin/bash

# ============================================================
# Quick Install Script - Download and Run Deploy Script
# ============================================================

# Download deploy script from your server or run locally
# Usage: curl -fsSL https://your-domain.com/deploy.sh | sudo bash

echo "============================================"
echo "  INTERSTELLAR NETWORK TECHNOLOGY"
echo "  Quick Environment Setup"
echo "============================================"
echo ""

# Check if deploy.sh exists in current directory
if [ -f "./deploy.sh" ]; then
    chmod +x ./deploy.sh
    sudo ./deploy.sh
else
    echo "deploy.sh not found in current directory"
    echo ""
    echo "Usage:"
    echo "  1. Upload deploy.sh to your server"
    echo "  2. Run: chmod +x deploy.sh && sudo ./deploy.sh"
fi
