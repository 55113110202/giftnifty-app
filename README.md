# Gift NIFTY - Live SGX NIFTY Futures Tracker

🎯 **Website**: [giftnifty.club](https://giftnifty.club)

A professional, modern web application to track Gift NIFTY (formerly SGX NIFTY) futures in real-time.

## 🌟 Features

- 📊 **Real-time tracking** of Gift NIFTY futures from 15:30 IST
- 📈 **Live metrics**: Open, High, Low, Current Market Price
- 🔄 **Auto-refresh** every 30 seconds
- 🎨 **Modern UI** with dark theme and smooth animations
- 📱 **Fully responsive** - works on all devices
- ⚡ **Fast and reliable** - Next.js + Flask architecture

## 🏗️ Architecture

### Backend (Heroku)
- **Framework**: Flask (Python)
- **Data Source**: TradingView Datafeed
- **API**: RESTful JSON endpoints
- **CORS**: Enabled for frontend access

### Frontend (Vercel)
- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **TypeScript**: Full type safety
- **Icons**: Lucide React

## 📁 Project Structure

```
finalsgx/
├── backend/              # Flask API
│   ├── app.py           # Main API server
│   ├── requirements.txt # Python dependencies
│   ├── Procfile         # Heroku configuration
│   └── runtime.txt      # Python version
│
├── frontend/            # Next.js App
│   ├── src/
│   │   └── app/
│   │       ├── layout.tsx    # Root layout
│   │       ├── page.tsx      # Main page
│   │       └── globals.css   # Global styles
│   ├── package.json
│   ├── next.config.js
│   └── tailwind.config.ts
│
├── SGX.py               # Original Python script
├── sgxpy.md            # Documentation
├── DEPLOYMENT_GUIDE.md # Full deployment instructions
└── README.md           # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.11+
- Heroku CLI
- Vercel CLI (optional)

### Local Development

#### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```
API runs on `http://localhost:5000`

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:3000`

## 📦 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete deployment instructions.

### Quick Deploy

#### Backend to Heroku:
```bash
cd backend
heroku create giftnifty-api
git push heroku main
```

#### Frontend to Vercel:
```bash
cd frontend
vercel --prod
```

## 🔧 Configuration

### Backend Environment Variables
No environment variables required for basic setup.

### Frontend Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=https://your-heroku-app.herokuapp.com
```

## 📊 API Documentation

### GET `/`
Health check endpoint
```json
{
  "status": "online",
  "service": "Gift NIFTY API",
  "version": "1.0"
}
```

### GET `/api/nifty`
Get Gift NIFTY metrics
```json
{
  "success": true,
  "data": {
    "openDateTime": "2025-10-01 15:30:00",
    "openValue": 24959.00,
    "highAfterClose": 25017.50,
    "lowAfterClose": 24945.50,
    "cmp": 25005.50,
    "change": 46.50,
    "changePercent": 0.19,
    "lastUpdated": "2025-10-01 20:30:00"
  }
}
```

## 🎨 Features Showcase

### Real-time Dashboard
- Large CMP display with color-coded change indicators
- Auto-refreshing data every 30 seconds
- Smooth animations on data updates

### Market Metrics
- **Open Value**: Close price at 15:30 IST
- **High After Close**: Maximum high from 15:30 onwards
- **Low After Close**: Minimum low from 15:30 onwards
- **CMP**: Current Market Price
- **Change**: Points and percentage from open

### Smart Features
- Automatic weekend/holiday handling
- Fallback to last trading day's 15:30
- Loading states and error handling
- Responsive design for mobile and desktop

## 🛠️ Tech Stack

### Backend
- Python 3.11
- Flask 3.0
- tvDatafeed 2.1.4
- Pandas 2.1.4
- Flask-CORS 4.0

### Frontend
- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3.4
- Framer Motion 11
- Lucide React

## 📈 Performance

- **Backend Response Time**: ~2-5 seconds (network dependent)
- **Frontend Load Time**: <2 seconds
- **Auto-refresh Interval**: 30 seconds
- **Uptime**: 99.9% (Heroku/Vercel infrastructure)

## 🔐 Security

- CORS enabled for frontend-only access
- Environment variables for sensitive config
- HTTPS enforced on both backend and frontend
- No authentication required (public data)

## 🐛 Troubleshooting

### Backend not responding
```bash
heroku logs --tail
heroku restart
```

### Frontend API connection error
1. Check `.env.local` has correct API URL
2. Verify backend is running
3. Check browser console for CORS errors

### Data not updating
- Verify TradingView datafeed is accessible
- Check if market is open
- Review backend logs for errors

## 📝 License

This project is for educational and informational purposes only.

**Financial Disclaimer**: Not financial advice. Use at your own risk. Data provided by third-party sources may have delays or inaccuracies.

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📧 Contact

For issues or questions, please check:
1. [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Backend logs: `heroku logs --tail`
3. Vercel deployment logs in dashboard

## 🎯 Roadmap

Future enhancements:
- [ ] Historical data charts
- [ ] Price alerts and notifications
- [ ] Multiple timeframe views
- [ ] Bank NIFTY futures tracking
- [ ] Export data to CSV
- [ ] Dark/Light theme toggle
- [ ] Real-time WebSocket updates

---

**Built with ❤️ for traders tracking Gift NIFTY futures**

**Live at**: [giftnifty.club](https://giftnifty.club) 🚀
