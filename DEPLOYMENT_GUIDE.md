# 🎯 Gift NIFTY - Complete Deployment Guide

## Project Structure
```
finalsgx/
├── backend/          # Flask API for Heroku
│   ├── app.py
│   ├── requirements.txt
│   ├── Procfile
│   ├── runtime.txt
│   └── README.md
└── frontend/         # Next.js app for Vercel
    ├── src/
    ├── package.json
    ├── next.config.js
    └── README.md
```

---

## 🚀 Part 1: Deploy Backend to Heroku

### Step 1: Install Heroku CLI
Download from: https://devcenter.heroku.com/articles/heroku-cli

Verify installation:
```bash
heroku --version
```

### Step 2: Login to Heroku
```bash
heroku login
```

### Step 3: Deploy Backend

Navigate to backend folder:
```bash
cd backend
```

Initialize Git (if not already):
```bash
git init
git add .
git commit -m "Initial backend commit"
```

Create Heroku app:
```bash
heroku create giftnifty-api
```
(Or use your preferred name)

Deploy to Heroku:
```bash
git push heroku main
```

Or if you're on master branch:
```bash
git push heroku master
```

### Step 4: Test Backend API

```bash
heroku open
```

Or visit: `https://giftnifty-api.herokuapp.com/api/nifty`

Expected response:
```json
{
  "success": true,
  "data": {
    "openDateTime": "2025-10-01 15:30:00",
    "openValue": 24959.00,
    ...
  }
}
```

### Step 5: View Logs (if issues)
```bash
heroku logs --tail
```

---

## 🎨 Part 2: Deploy Frontend to Vercel

### Step 1: Install Dependencies

Navigate to frontend folder:
```bash
cd frontend
npm install
```

### Step 2: Create Environment File

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=https://giftnifty-api.herokuapp.com
```
(Replace with your actual Heroku URL)

### Step 3: Test Locally

```bash
npm run dev
```

Visit: http://localhost:3000

### Step 4: Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

Install Vercel CLI:
```bash
npm i -g vercel
```

Login:
```bash
vercel login
```

Deploy:
```bash
vercel
```

Follow prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? **giftnifty**
- Directory? **./frontend** (or just press Enter if already in frontend folder)
- Override settings? **No**

For production deployment:
```bash
vercel --prod
```

#### Option B: Using Vercel Dashboard

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your repository
4. Select `frontend` folder as root directory
5. Add environment variable:
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: `https://giftnifty-api.herokuapp.com`
6. Click Deploy!

---

## 🌐 Part 3: Setup Custom Domain (giftnifty.club)

### Step 1: In Vercel Dashboard

1. Go to your project → Settings → Domains
2. Add domain: `giftnifty.club`
3. Add domain: `www.giftnifty.club`

### Step 2: Configure DNS (at your domain registrar)

Add these DNS records:

**For root domain (giftnifty.club):**
- Type: `A`
- Name: `@` (or leave empty)
- Value: `76.76.21.21`
- TTL: `3600` (or default)

**For www subdomain:**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com.`
- TTL: `3600` (or default)

### Step 3: Wait for DNS Propagation

DNS changes can take up to 48 hours (usually much faster, ~30 minutes)

Check status:
```bash
nslookup giftnifty.club
```

---

## 🧪 Testing Everything

### Test Backend API:
```bash
curl https://giftnifty-api.herokuapp.com/api/nifty
```

### Test Frontend:
Visit: https://giftnifty.vercel.app (temporary URL)
Or: https://giftnifty.club (once DNS is set up)

---

## 🔧 Troubleshooting

### Backend Issues

**Error: "Application error"**
```bash
heroku logs --tail
```

**Missing dependencies:**
```bash
heroku run pip list
```

**Restart dyno:**
```bash
heroku restart
```

### Frontend Issues

**API connection error:**
- Check `.env.local` has correct Heroku URL
- Verify CORS is enabled in Flask app (already included)
- Check browser console for errors

**Build fails:**
```bash
npm run build
```
Fix any TypeScript/ESLint errors

### CORS Issues

If you see CORS errors, backend already has:
```python
from flask_cors import CORS
CORS(app)
```

For specific origins (more secure):
```python
CORS(app, origins=["https://giftnifty.club", "https://www.giftnifty.club"])
```

---

## 📊 Monitoring & Maintenance

### Backend (Heroku)

View metrics:
```bash
heroku logs --tail
heroku ps
```

### Frontend (Vercel)

- Dashboard: https://vercel.com/dashboard
- View deployments, analytics, logs

### Auto-deployment

**Backend:**
- Push to Git → Auto-deploys to Heroku (if connected)

**Frontend:**
- Push to Git → Auto-deploys to Vercel (if connected)

---

## 💰 Cost Breakdown

### Heroku
- **Free Tier**: 550 dyno hours/month (enough for this project)
- **Hobby Tier**: $7/month (24/7 uptime, no sleep)

### Vercel
- **Free Tier**: Unlimited deployments, 100GB bandwidth
- Perfect for this project

### Domain
- **giftnifty.club**: ~$10-15/year (varies by registrar)

**Total Monthly Cost**: $0-7 (depending on Heroku tier)

---

## 🎉 Quick Start Commands

### Backend (First Time)
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
heroku create giftnifty-api
git push heroku main
heroku open
```

### Frontend (First Time)
```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_URL=https://giftnifty-api.herokuapp.com" > .env.local
npm run dev  # Test locally
vercel  # Deploy
```

### Update Backend
```bash
cd backend
git add .
git commit -m "Update message"
git push heroku main
```

### Update Frontend
```bash
cd frontend
git add .
git commit -m "Update message"
git push  # Auto-deploys if connected to Vercel
# Or: vercel --prod
```

---

## 📱 Final Checklist

- [ ] Backend deployed to Heroku
- [ ] Backend API responding at `/api/nifty`
- [ ] Frontend installed dependencies
- [ ] Frontend `.env.local` configured
- [ ] Frontend tested locally
- [ ] Frontend deployed to Vercel
- [ ] Custom domain added in Vercel
- [ ] DNS records configured
- [ ] Site accessible at giftnifty.club
- [ ] Data displaying correctly
- [ ] Auto-refresh working (30 seconds)

---

## 🆘 Need Help?

1. Check logs:
   - Backend: `heroku logs --tail`
   - Frontend: Vercel dashboard → Logs

2. Test API directly:
   ```bash
   curl https://your-app.herokuapp.com/api/nifty
   ```

3. Check environment variables:
   - Heroku: `heroku config`
   - Vercel: Dashboard → Settings → Environment Variables

---

**You're all set! 🚀**

Your Gift NIFTY tracker should now be live at:
- Backend API: https://giftnifty-api.herokuapp.com
- Frontend: https://giftnifty.club
