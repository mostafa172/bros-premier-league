# Deployment Guide - Bros Premier League

This guide provides step-by-step instructions for deploying the Bros Premier League application to production.

## Deployment Architecture

```
┌─────────────┐
│   NeonDB    │ ◄─── PostgreSQL Database (Serverless)
│  (Database) │
└──────┬──────┘
       │
       │ Connection String
       │
┌──────▼──────┐
│   Render    │ ◄─── Node.js API (Backend)
│  (Backend)  │
└──────┬──────┘
       │
       │ API Calls
       │
┌──────▼──────┐
│   Vercel    │ ◄─── React App (Frontend)
│  (Frontend) │
└─────────────┘
```

## Step 1: Deploy Database (NeonDB)

### 1.1 Create NeonDB Project

1. Go to [neon.tech](https://neon.tech) and sign up/login
2. Click "Create Project"
3. Choose a project name: `bros-premier-league`
4. Select a region (choose closest to your users)
5. Click "Create Project"

### 1.2 Setup Database Schema

1. In the NeonDB dashboard, go to "SQL Editor"
2. Copy the contents of `backend/database/schema.sql`
3. Paste and execute in the SQL Editor
4. Verify tables were created:
```sql
SELECT * FROM players;
SELECT * FROM fixtures;
```

### 1.3 Add Players

Execute these SQL statements to add players:
```sql
INSERT INTO players (name) VALUES ('Player 1');
INSERT INTO players (name) VALUES ('Player 2');
INSERT INTO players (name) VALUES ('Player 3');
-- Add all your players
```

### 1.4 Save Connection String

1. In NeonDB dashboard, go to "Connection Details"
2. Copy the connection string (it looks like):
   ```
   postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
3. Save this - you'll need it for Render

## Step 2: Deploy Backend (Render)

### 2.1 Create Render Account

1. Go to [render.com](https://render.com) and sign up/login
2. Connect your GitHub account

### 2.2 Create Web Service

1. Click "New +" → "Web Service"
2. Connect your repository
3. Configure the service:
   - **Name**: `bros-premier-league-api`
   - **Region**: Choose same as NeonDB or closest to users
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

### 2.3 Add Environment Variables

Click "Advanced" and add these environment variables:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Your NeonDB connection string |
| `NODE_ENV` | `production` |
| `PORT` | `10000` (or leave blank) |
| `CORS_ORIGIN` | `*` (temporarily, update after Vercel deployment) |

### 2.4 Deploy

1. Click "Create Web Service"
2. Wait for deployment to complete (5-10 minutes)
3. Once deployed, copy your backend URL:
   ```
   https://bros-premier-league-api.onrender.com
   ```
4. Test the API:
   ```
   https://bros-premier-league-api.onrender.com/health
   ```

### 2.5 Generate Fixtures

After deployment, generate all fixtures:
```bash
curl -X POST https://bros-premier-league-api.onrender.com/api/fixtures/generate
```

## Step 3: Deploy Frontend (Vercel)

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Connect your GitHub account

### 3.2 Import Project

1. Click "Add New..." → "Project"
2. Import your Git repository
3. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

### 3.3 Add Environment Variable

In "Environment Variables" section, add:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | Your Render backend URL (e.g., `https://bros-premier-league-api.onrender.com`) |

### 3.4 Deploy

1. Click "Deploy"
2. Wait for deployment to complete (2-5 minutes)
3. Once deployed, you'll get a URL like:
   ```
   https://bros-premier-league.vercel.app
   ```

## Step 4: Update CORS Settings

Now that you have your Vercel URL, update the backend CORS settings:

1. Go back to Render dashboard
2. Open your `bros-premier-league-api` service
3. Go to "Environment"
4. Update `CORS_ORIGIN` to your Vercel URL:
   ```
   https://bros-premier-league.vercel.app
   ```
5. Save changes (this will trigger a redeploy)

## Step 5: Verify Deployment

### 5.1 Test Backend

```bash
# Health check
curl https://bros-premier-league-api.onrender.com/health

# Get players
curl https://bros-premier-league-api.onrender.com/api/players

# Get fixtures
curl https://bros-premier-league-api.onrender.com/api/fixtures

# Get table
curl https://bros-premier-league-api.onrender.com/api/table
```

### 5.2 Test Frontend

1. Open your Vercel URL in a browser
2. Check that the app loads
3. Navigate between Fixtures and Table tabs
4. Try filtering fixtures
5. Click a fixture and add a score
6. Verify the table updates

## Troubleshooting

### Backend Issues

**Problem**: "Cannot connect to database"
- **Solution**: Check that `DATABASE_URL` in Render matches your NeonDB connection string
- Ensure the connection string includes `?sslmode=require`

**Problem**: "CORS error" in browser console
- **Solution**: Update `CORS_ORIGIN` in Render to match your Vercel URL exactly

**Problem**: Backend is slow to respond
- **Solution**: Render free tier spins down after inactivity. First request may take 30-60 seconds

### Frontend Issues

**Problem**: "Network Error" or "Failed to fetch"
- **Solution**: Check that `VITE_API_URL` in Vercel matches your Render backend URL
- Ensure the URL doesn't have a trailing slash

**Problem**: App shows but no data loads
- **Solution**: Check browser console for errors
- Verify backend is accessible by visiting the `/health` endpoint

### Database Issues

**Problem**: "No players found"
- **Solution**: Add players using NeonDB SQL Editor:
  ```sql
  INSERT INTO players (name) VALUES ('Player Name');
  ```

**Problem**: "No fixtures found"
- **Solution**: Generate fixtures using the API:
  ```bash
  curl -X POST https://your-backend-url.onrender.com/api/fixtures/generate
  ```

## Maintenance

### Adding New Players

1. Go to NeonDB SQL Editor
2. Add player:
   ```sql
   INSERT INTO players (name) VALUES ('New Player');
   ```
3. Regenerate fixtures (this will fail if fixtures exist, so you may need to add them manually):
   ```sql
   -- For each existing player, add home and away fixtures with the new player
   INSERT INTO fixtures (home_player_id, away_player_id) 
   VALUES (new_player_id, existing_player_id);
   ```

### Monitoring

- **Render**: Check logs in Render dashboard under "Logs" tab
- **Vercel**: Check deployment logs and runtime logs in Vercel dashboard
- **NeonDB**: Monitor database usage in NeonDB dashboard

### Updating the App

1. Push changes to your Git repository
2. Vercel will auto-deploy frontend changes
3. Render will auto-deploy backend changes
4. Check deployment status in respective dashboards

## Cost Considerations

- **NeonDB**: Free tier includes 0.5GB storage, sufficient for small tournaments
- **Render**: Free tier spins down after 15 minutes of inactivity
- **Vercel**: Free tier includes unlimited deployments and bandwidth

All services offer free tiers suitable for a small tournament among friends!

## Security Notes

- No authentication is implemented (trust-based system)
- Database credentials are stored securely in environment variables
- CORS is configured to only allow requests from your Vercel frontend
- All connections use HTTPS/SSL in production

---

**Need Help?** Check the main README.md or create an issue on GitHub.
