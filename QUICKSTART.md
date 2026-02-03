# Quick Start Guide - Bros Premier League

Get your tournament up and running in 5 minutes!

## Prerequisites

- Node.js installed (v18+)
- PostgreSQL installed and running
- Git (optional)

## Step 1: Database Setup (2 minutes)

```bash
# Create database
psql -U postgres
CREATE DATABASE bros_premier_league;
\q

# Run schema
cd backend
psql -U postgres -d bros_premier_league -f database/schema.sql

# Add your players (customize names!)
psql -U postgres -d bros_premier_league
INSERT INTO players (name) VALUES ('John'), ('Mike'), ('David'), ('Alex');
\q
```

## Step 2: Backend Setup (1 minute)

```bash
# Install dependencies
cd backend
npm install

# Create .env file
echo "DATABASE_URL=postgresql://postgres:your_password@localhost:5432/bros_premier_league
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173" > .env

# Start backend
npm run dev
```

Backend will run on `http://localhost:3001`

## Step 3: Generate Fixtures (30 seconds)

In a new terminal:
```bash
curl -X POST http://localhost:3001/api/fixtures/generate
```

You should see: `{"message":"Fixtures generated successfully","count":12}`

## Step 4: Frontend Setup (1 minute)

In a new terminal:
```bash
# Install dependencies
cd frontend
npm install

# Start frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

## Step 5: Use the App! 🎉

1. Open `http://localhost:5173` in your browser (or mobile)
2. Go to **Fixtures** tab
3. Click any fixture to add a score
4. Go to **Table** tab to see the standings update!

## Common Issues

### "Connection refused" error
- Make sure PostgreSQL is running: `pg_ctl status`
- Check your database password in `.env`

### "No fixtures found"
- Run the generate fixtures command (Step 3)

### Backend won't start
- Check if port 3001 is already in use
- Verify your `.env` file exists and has correct values

### Frontend shows "Network Error"
- Make sure backend is running on port 3001
- Check browser console for specific errors

## Next Steps

- **Add more players**: See README.md "Adding Players" section
- **Deploy to production**: See DEPLOYMENT.md
- **Customize**: Edit team names, colors, or add features!

## Testing the App

Try these scenarios:
1. Add a score: Click fixture → Enter scores → Save
2. Edit a score: Click completed fixture → Change scores → Save
3. Filter fixtures: Use dropdowns to filter by player or status
4. Check rankings: Add multiple scores and watch the table update

## Development Tips

- Backend auto-reloads with nodemon
- Frontend hot-reloads with Vite
- Check backend logs for API errors
- Use browser DevTools to debug frontend

---

**Happy Gaming! 🎮⚽**
