# 🚀 Get Started with Bros Premier League

Welcome! This guide will get you from zero to running in **5 minutes**.

## What You're Building

A mobile-first web app to track your EA FC tournament with:
- ⚽ Match fixtures with scores
- 📊 Live league table with rankings
- 📱 Mobile-optimized interface
- 🎮 Easy score submission

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (v18+) - [Download](https://nodejs.org/)
- ✅ PostgreSQL installed - [Download](https://www.postgresql.org/download/)
- ✅ A code editor (VS Code recommended)
- ✅ A terminal/command prompt

## Quick Start (5 Minutes)

### Step 1: Database (1 min)

Open terminal and run:
```bash
# Create database
psql -U postgres
CREATE DATABASE bros_premier_league;
\q

# Setup schema
cd backend
psql -U postgres -d bros_premier_league -f database/schema.sql
```

### Step 2: Add Your Players (1 min)

```bash
psql -U postgres -d bros_premier_league
INSERT INTO players (name) VALUES 
  ('John'), 
  ('Mike'), 
  ('David'), 
  ('Alex');
\q
```

### Step 3: Backend Setup (1 min)

```bash
cd backend
npm install

# Create .env file (update password if needed)
echo "DATABASE_URL=postgresql://postgres:postgres@localhost:5432/bros_premier_league
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173" > .env

# Start backend
npm run dev
```

Keep this terminal open! ✅

### Step 4: Generate Fixtures (30 sec)

Open a **new terminal**:
```bash
cd backend
npm run fixtures:generate
```

You should see: "✅ Fixtures generated successfully!"

### Step 5: Frontend Setup (1 min)

In the **same terminal**:
```bash
cd ../frontend
npm install
npm run dev
```

### Step 6: Open & Play! (30 sec)

1. Open browser to: `http://localhost:5173`
2. Click any fixture
3. Enter scores
4. Check the Table tab!

🎉 **You're done!**

## What's Next?

### Add More Players
```bash
cd backend
npm run players:add "New Player Name"
```

### View Current Players
```bash
npm run players:list
```

### Deploy to Production
See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide to:
- NeonDB (Database)
- Render (Backend)
- Vercel (Frontend)

## File Guide

- **README.md** - Complete documentation
- **QUICKSTART.md** - Alternative quick setup
- **DEPLOYMENT.md** - Production deployment guide
- **COMMANDS.md** - All commands reference
- **PROJECT_SUMMARY.md** - Technical overview

## Common Issues

### "Connection refused"
- PostgreSQL not running? Try: `pg_ctl start`
- Wrong password? Update `.env` file

### "No fixtures found"
- Run: `npm run fixtures:generate` in backend folder

### Port already in use
- Backend: Change `PORT` in `.env`
- Frontend: Vite will auto-assign new port

### Can't connect to database
- Check PostgreSQL is running
- Verify database exists: `psql -U postgres -l`
- Check `.env` has correct credentials

## Need Help?

1. Check [COMMANDS.md](COMMANDS.md) for command reference
2. Check [README.md](README.md) for detailed docs
3. Check terminal logs for error messages
4. Verify all prerequisites are installed

## Architecture Overview

```
┌─────────────┐
│ PostgreSQL  │  Your local database
│  (Port 5432)│
└──────┬──────┘
       │
┌──────▼──────┐
│   Backend   │  Node.js API
│  (Port 3001)│
└──────┬──────┘
       │
┌──────▼──────┐
│  Frontend   │  React App
│  (Port 5173)│
└─────────────┘
```

## Testing Your Setup

Try these to verify everything works:

```bash
# Test backend
curl http://localhost:3001/health

# Test players endpoint
curl http://localhost:3001/api/players

# Test table endpoint
curl http://localhost:3001/api/table
```

All should return JSON responses!

## Pro Tips

1. **Keep terminals open** - Backend and frontend need to run continuously
2. **Use npm scripts** - They're shortcuts for common tasks
3. **Check browser console** - For frontend errors
4. **Check terminal logs** - For backend errors
5. **Bookmark this file** - For quick reference

## Ready to Deploy?

Once you're happy with local testing:
1. Push code to GitHub
2. Follow [DEPLOYMENT.md](DEPLOYMENT.md)
3. Share your app URL with friends!

---

**Happy Gaming! 🎮⚽**

*Built with React, Node.js, PostgreSQL, and Tailwind CSS*
