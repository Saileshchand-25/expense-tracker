#!/bin/bash

# Expense Tracker - Quick Start Script
# This script helps you run the expense tracker locally

echo "🚀 Expense Tracker - Quick Start"
echo "================================"
echo ""
echo "Choose how to run:"
echo "1) Python Server (port 8000)"
echo "2) Open in default browser"
echo "3) Exit"
echo ""
read -p "Enter your choice (1-3): " choice

case $choice in
    1)
        echo ""
        echo "Starting Python server..."
        echo "Visit: http://localhost:8000"
        echo "Press Ctrl+C to stop"
        echo ""
        python3 -m http.server 8000
        ;;
    2)
        echo ""
        echo "Opening in browser..."
        if command -v xdg-open &> /dev/null; then
            xdg-open index.html
        elif command -v open &> /dev/null; then
            open index.html
        else
            echo "Please open index.html manually"
        fi
        ;;
    3)
        echo "Goodbye!"
        exit 0
        ;;
    *)
        echo "Invalid choice!"
        exit 1
        ;;
esac
