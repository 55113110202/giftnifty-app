# Gift NIFTY API - Backend Documentation

## 📋 Overview

Flask-based REST API that tracks Gift NIFTY (SGX NIFTY) futures data in real-time. The API fetches data every 1 minute from TradingView and provides cached results for instant responses.

## 🏗️ Architecture

### Technology Stack
- **Framework**: Flask 3.0.0
- **Data Source**: TradingView (tvdatafeed)
- **Data Processing**: Pandas 2.1.4
- **Server**: Gunicorn 21.2.0 (Production)
- **CORS**: Flask-CORS 4.0.0
- **Deployment**: Heroku

### Key Features
- ✅ Background task runs every 60 seconds
- ✅ Data cached in memory for instant API responses
- ✅ IST (Indian Standard Time) timezone support
- ✅ Automatic weekend/holiday handling
- ✅ CORS enabled for frontend integration
- ✅ Smart fallback to most recent 15:30 IST data

---

## 📁 Project Structure

```
backend/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── Procfile              # Heroku deployment config
├── .python-version       # Python version (3.11)
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Python 3.11 or higher
- pip (Python package manager)
- Git

### Local Development

1. **Clone the repository**
```bash
cd backend
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Run the development server**
```bash
python app.py
```

Server will start at: `http://localhost:5000`

---

## 📡 API Endpoints

### 1. Health Check
**GET** `/`

Check if API is online.

**Response:**
```json
{
  "status": "online",
  "service": "Gift NIFTY API",
  "version": "1.0",
  "backgroundTask": "running",
  "updateInterval": "60 seconds"
}
```

---

### 2. Get NIFTY Data
**GET** `/api/nifty`

Get Gift NIFTY futures metrics from 15:30 IST onwards.

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "openDateTime": "2025-10-01 15:30:00 IST",
    "openValue": 24959.0,
    "highAfterClose": 25017.5,
    "lowAfterClose": 24945.5,
    "cmp": 24976.5,
    "change": 17.5,
    "changePercent": 0.07,
    "lastUpdated": "2025-10-01 20:49:37 IST"
  },
  "cachedAt": "2025-10-01 20:49:37 IST"
}
```

**Response (Loading):**
```json
{
  "success": false,
  "error": "Data is being loaded, please wait...",
  "lastUpdated": null
}
```
**Status Code:** `503 Service Unavailable`

**Response (Error):**
```json
{
  "success": false,
  "error": "Error message here",
  "lastUpdated": "2025-10-01 20:49:37 IST"
}
```
**Status Code:** `500 Internal Server Error`

---

### 3. Check Status
**GET** `/api/status`

Check background task status and data availability.

**Response:**
```json
{
  "status": "running",
  "lastUpdated": "2025-10-01 20:49:37 IST",
  "hasData": true,
  "hasError": false,
  "error": null
}
```

---

## 🔧 Core Functions

### `get_stock_data()`
Fetches NIFTY SGX futures data from TradingView.

**Parameters:** None

**Returns:** `pandas.DataFrame` with columns:
- `datetime` (datetime): Timestamp in UTC
- `open` (float): Opening price
- `high` (float): Highest price
- `low` (float): Lowest price
- `close` (float): Closing price
- `volume` (float): Trading volume

**Bars Fetched:** 2880 (approximately 2 days of 1-minute data)

---

### `calculate_metrics(data)`
Calculates trading metrics from 15:30 IST onwards.

**Parameters:**
- `data` (DataFrame): Stock data from `get_stock_data()`

**Returns:** Dictionary with metrics or `None` if no data

**Logic:**
1. Convert UTC timestamps to IST
2. Find most recent 15:30:00 IST timestamp
3. Use close price at 15:30 as "Open Value"
4. Calculate high, low, and current price from 15:30 onwards
5. Calculate change and percentage change

**Fallback:** If exact 15:30:00 not found, uses closest time >= 15:30

---

### `fetch_and_cache_data()`
Background task that runs continuously.

**Behavior:**
- Runs in daemon thread
- Fetches data every 60 seconds
- Updates global `cached_data` dictionary
- Logs all operations to console
- Handles errors gracefully

**Console Output Example:**
```
======================================================================
[2025-10-01 20:49:37 IST] 🔄 Fetching NIFTY data...
[2025-10-01 20:49:37 IST] ✅ Data updated successfully!
======================================================================
📅 Open Date & Time    : 2025-10-01 15:30:00 IST
💰 Open Value          : 24959.0
📈 High After Close    : 25017.5
📉 Low After Close     : 24945.5
💹 CMP                 : 24976.5
📊 Change              : 17.5 (0.07%)
======================================================================
⏰ Next update in 60 seconds...
```

---

## 🌍 Timezone Handling

### IST Configuration
```python
from datetime import timezone, timedelta
IST = timezone(timedelta(hours=5, minutes=30))
```

### Conversions
- **Data fetch**: UTC (from TradingView)
- **Internal processing**: Converted to IST
- **API responses**: Displayed in IST with " IST" suffix
- **15:30 IST**: NSE closing time, start of tracking

---

## 🔄 Data Flow

```
TradingView API
      ↓
get_stock_data() [UTC data]
      ↓
calculate_metrics() [Convert to IST]
      ↓
Find 15:30 IST timestamp
      ↓
Calculate metrics from 15:30 onwards
      ↓
Cache in memory
      ↓
API serves cached data
      ↓
Wait 60 seconds → Repeat
```

---

## 📦 Dependencies

### Core Dependencies
```
Flask==3.0.0                    # Web framework
flask-cors==4.0.0              # CORS support
pandas==2.1.4                  # Data processing
gunicorn==21.2.0              # Production server
```

### Data Source
```
tvdatafeed (from GitHub)       # TradingView data fetcher
├── requests
├── websocket-client
└── setuptools
```

**Installation Source:** 
```
git+https://github.com/rongardF/tvdatafeed.git
```

---

## 🚀 Deployment to Heroku

### Step 1: Login
```bash
heroku login
```

### Step 2: Create App
```bash
heroku create your-app-name
```

### Step 3: Deploy
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku master
```

### Step 4: Check Logs
```bash
heroku logs --tail
```

### Heroku Configuration Files

**Procfile:**
```
web: gunicorn app:app
```

**.python-version:**
```
3.11
```

---

## 🔍 Troubleshooting

### Issue: "No data available"
**Cause:** TradingView API not responding or market closed

**Solution:**
- Check Heroku logs: `heroku logs --tail`
- Verify market hours
- Wait for next 1-minute update cycle

---

### Issue: Background thread not starting
**Cause:** Gunicorn worker issue

**Solution:**
- Background thread auto-starts when module loads
- Check logs for startup messages
- Restart dyno: `heroku restart`

---

### Issue: Old data showing
**Cause:** Weekend or holiday (showing last trading day)

**Solution:** 
- This is expected behavior!
- API shows most recent 15:30 IST from available data
- Automatic fallback to last trading day

---

### Issue: CORS errors
**Cause:** Frontend domain not allowed

**Current Config:** All origins allowed (`CORS(app)`)

**To restrict:**
```python
CORS(app, origins=[
    "https://giftnifty.club",
    "https://www.giftnifty.club"
])
```

---

## 🎯 Performance

### Metrics
- **API Response Time**: <10ms (cached)
- **Data Fetch Time**: 2-5 seconds (from TradingView)
- **Update Frequency**: Every 60 seconds
- **Memory Usage**: ~5-10MB
- **Heroku Dyno**: Standard/Hobby tier sufficient

### Optimization
- Data cached in memory (no database overhead)
- Background thread prevents API blocking
- Minimal dependencies
- Efficient pandas operations

---

## 🔐 Security

### Current Setup
- No authentication required (public data)
- CORS enabled for all origins
- HTTPS enforced on Heroku
- Environment variables not needed (no sensitive data)

### Recommendations for Production
1. Add rate limiting
2. Implement API key authentication
3. Restrict CORS to specific domains
4. Add request logging
5. Implement health check monitoring

---

## 📊 Monitoring

### Heroku Commands
```bash
# View logs
heroku logs --tail --app giftnifty-api

# Check dyno status
heroku ps --app giftnifty-api

# Restart app
heroku restart --app giftnifty-api

# View metrics
heroku addons:open papertrail  # If added
```

### Health Check
```bash
curl https://giftnifty-api-a5969e1ad6d6.herokuapp.com/
```

---

## 🧪 Testing

### Test API Locally
```bash
# Start server
python app.py

# Test health check
curl http://localhost:5000/

# Test NIFTY endpoint
curl http://localhost:5000/api/nifty

# Test status
curl http://localhost:5000/api/status
```

### Test on Heroku
```bash
curl https://giftnifty-api-a5969e1ad6d6.herokuapp.com/api/nifty
```

---

## 🔄 Update & Redeploy

### Make Changes
1. Edit `app.py` or other files
2. Test locally: `python app.py`
3. Commit changes:
```bash
git add .
git commit -m "Your commit message"
```
4. Deploy to Heroku:
```bash
git push heroku master
```
5. Verify: `heroku logs --tail`

---

## 💡 Future Enhancements

### Potential Features
- [ ] Database integration (PostgreSQL) for historical data
- [ ] WebSocket support for real-time updates
- [ ] Multiple timeframes (5min, 15min, 1hr)
- [ ] Bank NIFTY support
- [ ] Price alerts via email/SMS
- [ ] Technical indicators (RSI, MACD, etc.)
- [ ] Historical data API endpoint
- [ ] CSV/Excel export functionality
- [ ] Authentication & rate limiting
- [ ] Redis cache for multiple workers

---

## 📞 Support

### Heroku App
- **Name**: giftnifty-api
- **URL**: https://giftnifty-api-a5969e1ad6d6.herokuapp.com
- **Region**: US

### Useful Commands
```bash
# View app info
heroku info --app giftnifty-api

# Open app in browser
heroku open --app giftnifty-api

# Access bash
heroku run bash --app giftnifty-api
```

---

## 📝 Notes

### Important Considerations
1. **No-login method**: Using TradingView without authentication limits data access
2. **Data delay**: May have slight delays compared to real-time
3. **15:30 IST logic**: Tracks from NSE closing time onwards
4. **Weekend handling**: Automatically uses last trading day's data
5. **Background task**: Runs independently in daemon thread

### Timezone Notes
- All timestamps stored internally in UTC
- Converted to IST for display
- 15:30 IST = 10:00 UTC (approximately)

---

## 🎓 Learning Resources

### Flask Documentation
- https://flask.palletsprojects.com/

### Gunicorn Documentation
- https://docs.gunicorn.org/

### Heroku Python Guide
- https://devcenter.heroku.com/articles/getting-started-with-python

### Pandas Documentation
- https://pandas.pydata.org/docs/

---

## 📜 License

This project is for educational and informational purposes only.

**Disclaimer**: Not financial advice. Use at your own risk. Past performance does not guarantee future results.

---

**Last Updated**: October 1, 2025  
**Version**: 1.0  
**Deployment**: Heroku
