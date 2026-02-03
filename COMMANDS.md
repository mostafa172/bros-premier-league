# Common Commands - Bros Premier League

Quick reference for common tasks during development and deployment.

## Local Development

### First Time Setup

```bash
# 1. Setup Database
psql -U postgres
CREATE DATABASE bros_premier_league;
\q
cd backend
psql -U postgres -d bros_premier_league -f database/schema.sql

# 2. Install Backend Dependencies
cd backend
npm install

# 3. Create Backend .env
# Create backend/.env with:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/bros_premier_league
# PORT=3001
# NODE_ENV=development
# CORS_ORIGIN=http://localhost:5173

# 4. Install Frontend Dependencies
cd ../frontend
npm install

# 5. Add Players (choose one method)
# Method A: Using script
cd ../backend
npm run players:add "Player Name"

# Method B: Using SQL
psql -U postgres -d bros_premier_league
INSERT INTO players (name) VALUES ('Player 1'), ('Player 2'), ('Player 3');
\q

# 6. Generate Fixtures
cd backend
npm run fixtures:generate
```

### Daily Development

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend
cd frontend
npm run dev

# Terminal 3: Available for commands
```

## Player Management

```bash
# List all players
cd backend
npm run players:list

# Add a new player
npm run players:add "New Player Name"

# Add multiple players (SQL)
psql -U postgres -d bros_premier_league
INSERT INTO players (name) VALUES ('Player 1'), ('Player 2');
\q
```

## Fixture Management

```bash
# Generate all fixtures (home & away)
cd backend
npm run fixtures:generate

# Or use API
curl -X POST http://localhost:3001/api/fixtures/generate
```

## Database Commands

```bash
# Connect to database
psql -U postgres -d bros_premier_league

# View all players
SELECT * FROM players;

# View all fixtures
SELECT f.id, hp.name as home, ap.name as away, f.home_score, f.away_score, f.is_completed
FROM fixtures f
JOIN players hp ON f.home_player_id = hp.id
JOIN players ap ON f.away_player_id = ap.id;

# View completed fixtures only
SELECT * FROM fixtures WHERE is_completed = true;

# Reset all scores (keep fixtures)
UPDATE fixtures SET home_score = NULL, away_score = NULL, is_completed = false;

# Delete all fixtures
DELETE FROM fixtures;

# Delete all players (cascades to fixtures)
DELETE FROM players;

# Exit psql
\q
```

## API Testing

```bash
# Health check
curl http://localhost:3001/health

# Get all players
curl http://localhost:3001/api/players

# Get all fixtures
curl http://localhost:3001/api/fixtures

# Get fixtures for specific player (replace 1 with player ID)
curl http://localhost:3001/api/fixtures?playerId=1

# Get only completed fixtures
curl http://localhost:3001/api/fixtures?status=completed

# Get only pending fixtures
curl http://localhost:3001/api/fixtures?status=pending

# Update a fixture score (replace 1 with fixture ID)
curl -X PUT http://localhost:3001/api/fixtures/1/score \
  -H "Content-Type: application/json" \
  -d '{"home_score": 3, "away_score": 1}'

# Get league table
curl http://localhost:3001/api/table

# Add a player via API
curl -X POST http://localhost:3001/api/players \
  -H "Content-Type: application/json" \
  -d '{"name": "New Player"}'
```

## Build Commands

```bash
# Build frontend for production
cd frontend
npm run build

# Preview production build
npm run preview

# Backend doesn't need building (Node.js runs directly)
```

## Git Commands

```bash
# Initialize repository
git init
git add .
git commit -m "Initial commit: Bros Premier League"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/bros-premier-league.git
git branch -M main
git push -u origin main

# Daily workflow
git add .
git commit -m "Description of changes"
git push
```

## Deployment Commands

### Deploy to Render (Backend)

```bash
# Render auto-deploys from Git
# Just push to your repository:
git push origin main

# Or manually trigger in Render dashboard
```

### Deploy to Vercel (Frontend)

```bash
# Option 1: Vercel auto-deploys from Git
git push origin main

# Option 2: Manual deploy via Vercel CLI
cd frontend
npx vercel --prod
```

### Database Migration (NeonDB)

```bash
# Run schema in NeonDB SQL Editor
# Copy contents of backend/database/schema.sql
# Paste in NeonDB SQL Editor and execute

# Or use psql with NeonDB connection string
psql "postgresql://user:pass@host.neon.tech/dbname?sslmode=require" \
  -f backend/database/schema.sql
```

## Troubleshooting Commands

```bash
# Check if PostgreSQL is running
pg_ctl status

# Start PostgreSQL (if not running)
pg_ctl start

# Check Node.js version
node --version

# Check npm version
npm --version

# Check what's running on port 3001
# Windows:
netstat -ano | findstr :3001
# Mac/Linux:
lsof -i :3001

# Kill process on port (Windows)
# Find PID from above command, then:
taskkill /PID <PID> /F

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check backend logs (if using PM2 or similar)
npm run dev  # Shows logs in terminal

# Check database connection
cd backend
node -e "require('dotenv').config(); const pool = require('./src/config/database'); pool.query('SELECT NOW()').then(r => console.log('✅ Connected:', r.rows[0])).catch(e => console.error('❌ Error:', e.message)).finally(() => process.exit())"
```

## Useful SQL Queries

```sql
-- Get player statistics
SELECT 
  p.name,
  COUNT(CASE WHEN (f.home_player_id = p.id AND f.home_score > f.away_score) 
              OR (f.away_player_id = p.id AND f.away_score > f.home_score) 
         THEN 1 END) as wins,
  COUNT(CASE WHEN f.home_score = f.away_score THEN 1 END) as draws,
  COUNT(CASE WHEN (f.home_player_id = p.id AND f.home_score < f.away_score) 
              OR (f.away_player_id = p.id AND f.away_score < f.home_score) 
         THEN 1 END) as losses
FROM players p
LEFT JOIN fixtures f ON (f.home_player_id = p.id OR f.away_player_id = p.id) 
  AND f.is_completed = true
GROUP BY p.id, p.name
ORDER BY wins DESC;

-- Find highest scoring match
SELECT 
  hp.name as home,
  ap.name as away,
  f.home_score,
  f.away_score,
  (f.home_score + f.away_score) as total_goals
FROM fixtures f
JOIN players hp ON f.home_player_id = hp.id
JOIN players ap ON f.away_player_id = ap.id
WHERE f.is_completed = true
ORDER BY total_goals DESC
LIMIT 1;

-- Get head-to-head between two players (replace names)
SELECT 
  hp.name as home,
  ap.name as away,
  f.home_score,
  f.away_score
FROM fixtures f
JOIN players hp ON f.home_player_id = hp.id
JOIN players ap ON f.away_player_id = ap.id
WHERE (hp.name = 'Player1' AND ap.name = 'Player2')
   OR (hp.name = 'Player2' AND ap.name = 'Player1')
   AND f.is_completed = true;
```

## Package Management

```bash
# Check for outdated packages
cd backend
npm outdated

cd ../frontend
npm outdated

# Update all packages (be careful!)
npm update

# Update specific package
npm install package-name@latest

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

## Environment Variables

### Backend (.env)
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/bros_premier_league
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:3001
```

### Production (Render)
```bash
DATABASE_URL=<neondb-connection-string>
NODE_ENV=production
PORT=10000
CORS_ORIGIN=<vercel-url>
```

### Production (Vercel)
```bash
VITE_API_URL=<render-backend-url>
```

---

**Pro Tip**: Bookmark this file for quick reference! 📌
