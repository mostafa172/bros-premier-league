# Setup Instructions for Bros Premier League

## Quick Setup Steps

### Option A: If PostgreSQL is Installed

1. **Find PostgreSQL bin directory** (usually one of these):
   - `C:\Program Files\PostgreSQL\16\bin`
   - `C:\Program Files\PostgreSQL\15\bin`
   - `C:\Program Files\PostgreSQL\14\bin`

2. **Open Command Prompt as Administrator** and run:

```cmd
cd "C:\Program Files\PostgreSQL\16\bin"

:: Create database
psql -U postgres -c "CREATE DATABASE bros_premier_league;"

:: Setup schema and add players
cd "C:\Users\77709\OneDrive - Bain\Documents\Personal\ps-league\backend\database"
psql -U postgres -d bros_premier_league -f setup.sql
```

### Option B: Using pgAdmin (Easier!)

1. Open **pgAdmin** (should be installed with PostgreSQL)
2. Connect to your PostgreSQL server
3. Right-click on **Databases** → **Create** → **Database**
   - Name: `bros_premier_league`
   - Click **Save**
4. Click on `bros_premier_league` database
5. Open **Query Tool** (Tools menu or toolbar icon)
6. Open file: `backend/database/setup.sql`
7. Click **Execute** (F5)

You should see: "Database setup complete!" and "player_count: 9"

### Option C: Using DBeaver or Another DB Tool

1. Connect to PostgreSQL (localhost:5432)
2. Create database: `bros_premier_league`
3. Open SQL editor
4. Open and execute: `backend/database/setup.sql`

---

## After Database Setup

Once your database is ready with all 9 players, continue with these steps:

### Step 1: Start Backend

Open a terminal:

```bash
cd backend
npm install
npm run dev
```

You should see:
```
🚀 Bros Premier League API running on port 3001
📊 Environment: development
Database connected successfully
```

### Step 2: Generate Fixtures

Open a **new terminal**:

```bash
cd backend
npm run fixtures:generate
```

You should see:
```
📋 Found 9 players:
  - Zuki
  - Kalo
  - Trieka
  - Bomba
  - Bodda
  - Hadouta
  - 3ammeer
  - Bahro
  - Sasa

🔄 Generating 72 fixtures...
✅ Fixtures generated successfully!

📊 Total fixtures: 72
   (9 players × 8 opponents × 2 legs)
```

### Step 3: Start Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Step 4: Open the App!

1. Open your browser to: **http://localhost:5173**
2. You should see "⚽ Bros Premier League"
3. Click **Fixtures** tab - you'll see 72 fixtures
4. Try filtering by player (e.g., "Zuki")
5. Click any fixture to add a score
6. Go to **Table** tab to see the standings!

---

## Troubleshooting

### Can't find PostgreSQL?

Check these locations:
```
C:\Program Files\PostgreSQL\
C:\Program Files (x86)\PostgreSQL\
```

Or search for `pgAdmin` in Windows Start menu.

### PostgreSQL not installed?

Download from: https://www.postgresql.org/download/windows/

During installation:
- Remember your password for `postgres` user
- Default port: 5432
- Install pgAdmin (comes with PostgreSQL)

### Different PostgreSQL password?

Edit `backend/.env` and change the password in DATABASE_URL:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/bros_premier_league
```

### Port 3001 already in use?

Change in `backend/.env`:
```
PORT=3002
```

---

## Quick Test Commands

After starting backend, test these in a new terminal:

```bash
# Health check
curl http://localhost:3001/health

# Get players
curl http://localhost:3001/api/players

# Get table
curl http://localhost:3001/api/table
```

All should return JSON!

---

## Your Players

The following players have been added to your league:

1. Zuki
2. Kalo
3. Trieka
4. Bomba
5. Bodda
6. Hadouta
7. 3ammeer
8. Bahro
9. Sasa

Each player will play:
- **8 home games** (one against each opponent)
- **8 away games** (one against each opponent)
- **Total: 16 games per player**
- **Total fixtures in league: 72 games**

---

**Need help? Check the error messages in your terminal - they usually tell you what's wrong!**
