# ⚽ Bros Premier League

A mobile-first web application for tracking an EA FC tournament between friends. Features include fixture management, score submission, and a live league table with sophisticated ranking logic.

## Features

- **Fixtures Tab**: View all matches (home & away format) with filtering options
  - Filter by player
  - Filter by status (to be played / finished)
  - Click any fixture to add or edit scores
  
- **League Table**: Live standings with comprehensive statistics
  - Ranking based on: Points → Goal Difference → Head-to-Head → Goals For → Goals Against
  - Shows: Position, Played, Wins, Draws, Losses, Goals For/Against, Goal Difference, Points
  
- **Mobile-First Design**: Optimized for mobile phones with touch-friendly interface
- **No Authentication**: Trust-based system - anyone can view and update scores

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Deployment**: 
  - Frontend: Vercel
  - Backend: Render
  - Database: NeonDB

## Local Development Setup

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.template`:
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/bros_premier_league
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

4. Create the database:
```bash
psql -U postgres
CREATE DATABASE bros_premier_league;
\q
```

5. Run the schema to create tables:
```bash
psql -U postgres -d bros_premier_league -f database/schema.sql
```

6. Add players manually (via psql or a database client):
```sql
INSERT INTO players (name) VALUES ('Player 1');
INSERT INTO players (name) VALUES ('Player 2');
INSERT INTO players (name) VALUES ('Player 3');
-- Add more players as needed
```

7. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost:3001):
```bash
VITE_API_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Generate Fixtures

After adding players, generate all fixtures (home and away):

**Option 1**: Using the API directly:
```bash
curl -X POST http://localhost:3001/api/fixtures/generate
```

**Option 2**: Using a database client or psql, you can manually insert fixtures, or use the API endpoint above which automatically generates all home/away combinations.

## Deployment

### NeonDB (Database)

1. Create a NeonDB account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Run the schema from `backend/database/schema.sql` in the NeonDB SQL editor
5. Add players using SQL INSERT statements

### Render (Backend)

1. Create a Render account at [render.com](https://render.com)
2. Create a new Web Service
3. Connect your Git repository
4. Set the following:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Root Directory**: `backend`
5. Add environment variables:
   - `DATABASE_URL`: Your NeonDB connection string
   - `NODE_ENV`: `production`
   - `CORS_ORIGIN`: Your Vercel frontend URL
   - `PORT`: `10000` (or leave blank for Render's default)
6. Deploy

### Vercel (Frontend)

1. Create a Vercel account at [vercel.com](https://vercel.com)
2. Import your Git repository
3. Set the following:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL`: Your Render backend URL
5. Deploy

## API Endpoints

### Players
- `GET /api/players` - Get all players
- `POST /api/players` - Add a new player

### Fixtures
- `GET /api/fixtures` - Get all fixtures (supports `?playerId=X` and `?status=completed|pending`)
- `PUT /api/fixtures/:id/score` - Update fixture score
- `POST /api/fixtures/generate` - Generate all fixtures (home & away)

### Table
- `GET /api/table` - Get league table with rankings

### Health
- `GET /health` - Health check endpoint

## Adding Players

Players must be added manually to the database. You can do this via:

1. **Database client** (pgAdmin, DBeaver, etc.)
2. **psql command line**:
```sql
INSERT INTO players (name) VALUES ('Player Name');
```
3. **API endpoint** (if you want to create an admin interface):
```bash
curl -X POST http://localhost:3001/api/players \
  -H "Content-Type: application/json" \
  -d '{"name": "Player Name"}'
```

After adding all players, generate fixtures using:
```bash
curl -X POST http://localhost:3001/api/fixtures/generate
```

## Ranking Logic

The league table uses sophisticated ranking based on:

1. **Points** (3 for win, 1 for draw, 0 for loss) - descending
2. **Goal Difference** - descending
3. **Head-to-Head record** - comparing direct matches between tied players
4. **Goals For** - descending
5. **Goals Against** - ascending

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.

---

**Bros Premier League** © 2026
