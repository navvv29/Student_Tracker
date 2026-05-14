# Student Activity Tracker

A full-stack web application for tracking student activities, built with React and Flask.

## Features
- Add, view, and delete student activities
- Summary statistics (total entries, hours, most active student)
- Filter by student name, sort by name or hours
- Liquid glass morphism UI with video background

## Tech Stack
- **Frontend**: React, Vite, Axios, Lucide Icons
- **Backend**: Flask, SQLite
- **Deployment**: Render (single web service)

## Local Development

**Backend** (terminal 1):
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Frontend** (terminal 2):
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Deployment (Render)
1. Push to GitHub
2. Create a new **Web Service** on Render
3. Connect your GitHub repo
4. Configure:
   - **Build Command**: `chmod +x build.sh && ./build.sh`
   - **Start Command**: `cd backend && gunicorn app:app --bind 0.0.0.0:$PORT`
5. Deploy

> **Note**: SQLite data resets on each Render deploy (ephemeral filesystem).
