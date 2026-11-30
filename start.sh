#!/bin/bash
echo "========================================================"
echo "  AI Agency & Solopreneur OS - Launching Local App..."
echo "========================================================"
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi
echo "Starting development server on http://localhost:4321 ..."
npm run dev
