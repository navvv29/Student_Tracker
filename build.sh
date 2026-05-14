#!/usr/bin/env bash
# Render Build Script
# Builds the React frontend and installs Python dependencies

set -o errexit

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Install backend dependencies
cd backend
pip install -r requirements.txt
