# 🚀 Deploy Bros Premier League - Step by Step

## Prerequisites
- GitHub account (to push your code)
- NeonDB account (free)
- Render account (free)
- Vercel account (free)

---

## Step 1: Push to GitHub (5 minutes)

### 1.1 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `bros-premier-league`
3. Make it **Private** (recommended) or Public
4. **DO NOT** initialize with README (we already have one)
5. Click **Create repository**

### 1.2 Push Your Code

Open a terminal in your project folder and run:

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Bros Premier League"

# Add your GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/bros-premier-league.git

# Push to GitHub
git branch -M main
git push -u origin main
```

✅ **Checkpoint**: Your code is now on GitHub!

---

## Step 2: Deploy Database to NeonDB (5 minutes)

### 2.1 Create NeonDB Account & Project

1. Go to [neon.tech](https://neon.tech)
2. Click **Sign Up** (can use GitHub account)
3. Click **Create a project**
4. Project name: `bros-premier-league`
5. Region: Choose closest to you
6. Click **Create Project**

### 2.2 Setup Database

1. In your NeonDB dashboard, click **SQL Editor**
2. Copy and paste the entire contents of `backend/database/setup.sql`
3. Click **Run** (or press Ctrl+Enter)
4. You should see: "Database setup complete! 9 players added"

### 2.3 Generate Fixtures

1. Stay in SQL Editor
2. Run this query to get player IDs:
   ```sql
   SELECT * FROM players ORDER BY name;
   ```
3. You should see your 9 players!

### 2.4 Save Connection String

1. Click **Dashboard** (top left)
2. Click **Connection Details**
3. Copy the **Connection string**
4. It looks like:
   ```
   postgresql://user:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
5. **Save this** - you'll need it for Render!

✅ **Checkpoint**: Database is ready with 9 players!

---

## Step 3: Deploy Backend to Render (5 minutes)

### 3.1 Create Render Account

1. Go to [render.com](https://render.com)
2. Click **Get Started**
3. Sign up with GitHub (easiest)

### 3.2 Create Web Service

1. Click **New +** → **Web Service**
2. Click **Connect** next to your GitHub repository
3. If you don't see it, click **Configure account** and grant access

### 3.3 Configure Service

**Basic Settings:**
- Name: `bros-premier-league-api`
- Region: Same as your NeonDB region (or closest)
- Branch: `main`
- Root Directory: `backend`
- Runtime: `Node`

**Build & Deploy:**
- Build Command: `npm install`
- Start Command: `npm start`

**Instance Type:**
- Select: **Free**

### 3.4 Add Environment Variables

Click **Advanced** → **Add Environment Variable**

Add these 4 variables:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Your NeonDB connection string |
| `NODE_ENV` | `production` |
| `PORT` | `10000` |
| `CORS_ORIGIN` | `*` (we'll update this later) |

### 3.5 Deploy!

1. Click **Create Web Service**
2. Wait 3-5 minutes for deployment
3. You'll see logs building and deploying
4. When done, you'll see: "Your service is live 🎉"

### 3.6 Get Your Backend URL

1. At the top, you'll see your URL: `https://bros-premier-league-api.onrender.com`
2. **Copy this URL** - you'll need it!

### 3.7 Generate Fixtures

Open a terminal and run:

```bash
curl -X POST https://YOUR-RENDER-URL.onrender.com/api/fixtures/generate
```

You should see: `{"message":"Fixtures generated successfully","count":72}`

✅ **Checkpoint**: Backend API is live with fixtures!

---

## Step 4: Deploy Frontend to Vercel (5 minutes)

### 4.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up**
3. Sign up with GitHub (easiest)

### 4.2 Import Project

1. Click **Add New...** → **Project**
2. Find your `bros-premier-league` repository
3. Click **Import**

### 4.3 Configure Project

**Framework Preset:** Vite (should auto-detect)

**Root Directory:** `frontend`

**Build Settings:**
- Build Command: `npm run build` ✅ (auto-filled)
- Output Directory: `dist` ✅ (auto-filled)
- Install Command: `npm install` ✅ (auto-filled)

### 4.4 Add Environment Variable

Click **Environment Variables**

Add:
- **Key**: `VITE_API_URL`
- **Value**: Your Render backend URL (e.g., `https://bros-premier-league-api.onrender.com`)
- Click **Add**

### 4.5 Deploy!

1. Click **Deploy**
2. Wait 2-3 minutes
3. You'll see: "Congratulations! 🎉"
4. Click **Continue to Dashboard**

### 4.6 Get Your App URL

1. You'll see your URL: `https://bros-premier-league.vercel.app` (or similar)
2. **Copy this URL**

✅ **Checkpoint**: Frontend is live!

---

## Step 5: Update CORS (2 minutes)

Now that you have your Vercel URL, update backend security:

1. Go back to Render dashboard
2. Open your `bros-premier-league-api` service
3. Click **Environment** (left sidebar)
4. Find `CORS_ORIGIN`
5. Change from `*` to your Vercel URL: `https://bros-premier-league.vercel.app`
6. Click **Save Changes**
7. Render will automatically redeploy (1-2 minutes)

✅ **Checkpoint**: CORS is secured!

---

## Step 6: Test Your Live App! 🎉

1. Open your Vercel URL: `https://bros-premier-league.vercel.app`
2. You should see: ⚽ Bros Premier League
3. Click **Fixtures** tab - see 72 matches
4. Click a fixture → Add a score
5. Go to **Table** tab - see standings!

---

## 🎊 **You're Live!**

Share your app URL with your friends:
`https://bros-premier-league.vercel.app`

### URLs to Bookmark:

- **App**: Your Vercel URL
- **Backend API**: Your Render URL
- **Database**: NeonDB Dashboard
- **Deployments**: 
  - Vercel Dashboard: [vercel.com/dashboard](https://vercel.com/dashboard)
  - Render Dashboard: [dashboard.render.com](https://dashboard.render.com)
  - NeonDB Dashboard: [console.neon.tech](https://console.neon.tech)

---

## 🔧 Future Updates

### To Update Your App:

1. Make changes locally
2. Test locally
3. Push to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
4. Vercel and Render will **auto-deploy**!

---

## 💡 Troubleshooting

### "Failed to load fixtures"
- Check Render logs: Is backend running?
- Check Network tab in browser: Any 500 errors?
- Verify `VITE_API_URL` in Vercel matches Render URL

### "CORS error"
- Make sure `CORS_ORIGIN` in Render matches your Vercel URL exactly
- Include `https://` and don't add trailing `/`

### Render spinning down (slow first load)
- Free tier sleeps after 15 min inactivity
- First request after sleep takes 30-60 seconds
- Subsequent requests are fast!

---

**Need help? All your dashboards have logs to debug issues!**
