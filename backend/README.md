# Gift NIFTY API - Backend

Flask API for Gift NIFTY (SGX NIFTY) futures tracking.

## Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

Server runs on `http://localhost:5000`

## API Endpoints

### GET /
Health check endpoint

### GET /api/nifty
Returns Gift NIFTY metrics from 15:30 IST

Response:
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

## Deploy to Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Deploy
git init
git add .
git commit -m "Initial commit"
git push heroku main
```
