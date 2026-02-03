# 🚀 Deployment Checklist

Use this checklist to deploy Bros Premier League:

## Before You Start

- [ ] Code is working locally
- [ ] Backend runs on `http://localhost:3001`
- [ ] Frontend runs on `http://localhost:5174`
- [ ] All 72 fixtures are generated
- [ ] Tested adding scores and viewing table

---

## Step 1: GitHub ⏱️ 5 min

- [ ] Created GitHub repository: `bros-premier-league`
- [ ] Initialized git: `git init`
- [ ] Added files: `git add .`
- [ ] Committed: `git commit -m "Initial commit"`
- [ ] Added remote: `git remote add origin [URL]`
- [ ] Pushed: `git push -u origin main`

**Verify**: Code visible on GitHub

---

## Step 2: NeonDB (Database) ⏱️ 5 min

- [ ] Created NeonDB account
- [ ] Created project: `bros-premier-league`
- [ ] Opened SQL Editor
- [ ] Ran `backend/database/setup.sql`
- [ ] Verified 9 players added
- [ ] Copied connection string

**Connection String**: `postgresql://...`

**Verify**: Run `SELECT COUNT(*) FROM players;` → should return 9

---

## Step 3: Render (Backend) ⏱️ 5 min

- [ ] Created Render account
- [ ] Created new Web Service
- [ ] Connected GitHub repository
- [ ] Set root directory: `backend`
- [ ] Set build command: `npm install`
- [ ] Set start command: `npm start`
- [ ] Added environment variables:
  - [ ] `DATABASE_URL` = NeonDB connection string
  - [ ] `NODE_ENV` = `production`
  - [ ] `PORT` = `10000`
  - [ ] `CORS_ORIGIN` = `*` (temporary)
- [ ] Deployed successfully
- [ ] Copied Render URL

**Backend URL**: `https://bros-premier-league-api.onrender.com`

**Verify**: Open `[YOUR-URL]/health` → should show "ok"

### Generate Fixtures:

```bash
curl -X POST https://YOUR-RENDER-URL.onrender.com/api/fixtures/generate
```

- [ ] Generated fixtures successfully (72 fixtures)

---

## Step 4: Vercel (Frontend) ⏱️ 5 min

- [ ] Created Vercel account
- [ ] Imported GitHub repository
- [ ] Set root directory: `frontend`
- [ ] Verified build settings (auto-detected)
- [ ] Added environment variable:
  - [ ] `VITE_API_URL` = Your Render backend URL
- [ ] Deployed successfully
- [ ] Copied Vercel URL

**Frontend URL**: `https://bros-premier-league.vercel.app`

**Verify**: Open URL → should see ⚽ Bros Premier League

---

## Step 5: Update CORS ⏱️ 2 min

- [ ] Went to Render dashboard
- [ ] Opened backend service
- [ ] Clicked Environment
- [ ] Updated `CORS_ORIGIN` to Vercel URL
- [ ] Saved (auto-redeploys)

**Verify**: Can load fixtures and table in production app

---

## Step 6: Final Testing ⏱️ 5 min

Test your live app:

- [ ] Fixtures tab loads (72 fixtures visible)
- [ ] Filter by player works
- [ ] Filter by opponent works (when player selected)
- [ ] Filter by status works
- [ ] Can click fixture to open modal
- [ ] Can add/edit scores
- [ ] Table tab loads with standings
- [ ] Toast notifications work
- [ ] Football favicon appears ⚽

---

## ✅ Deployment Complete!

Your app is live at: `_________________________`

Share with friends and start your tournament! 🎮⚽

---

## 📝 Post-Deployment Notes

### Monitoring

Check these dashboards regularly:
- **Vercel**: [vercel.com/dashboard](https://vercel.com/dashboard)
- **Render**: [dashboard.render.com](https://dashboard.render.com)  
- **NeonDB**: [console.neon.tech](https://console.neon.tech)

### Free Tier Limits

- **NeonDB**: 0.5 GB storage (plenty for your league)
- **Render**: Spins down after 15 min inactivity
- **Vercel**: Unlimited deployments

### To Update

1. Make changes locally
2. Test locally
3. `git add .`
4. `git commit -m "Update message"`
5. `git push`
6. Vercel & Render auto-deploy!

---

**Congratulations! 🎉 Your tournament app is live!**
