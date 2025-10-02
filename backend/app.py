from flask import Flask, jsonify
from flask_cors import CORS
from tvDatafeed import TvDatafeed, Interval
from datetime import datetime, timedelta, timezone
import pandas as pd
import threading
import time
import atexit

# Define IST timezone (UTC+5:30)
IST = timezone(timedelta(hours=5, minutes=30))

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Global variable to store cached data
cached_data = {
    'data': None,
    'last_updated': None,
    'error': None
}

# Global variable for background thread
background_thread = None
thread_stop_event = threading.Event()

def get_stock_data():
    """Fetch NIFTY SGX futures data"""
    tv = TvDatafeed()
    
    nifty_sgx = tv.get_hist(
        symbol='NIFTY',
        exchange='NSEIX',
        interval=Interval.in_1_minute,
        n_bars=2880,
        fut_contract=1
    )
    
    nifty_sgx = nifty_sgx.reset_index().astype({
        'datetime': str,
        'open': float,
        'high': float,
        'low': float,
        'close': float,
        'volume': float
    })
    
    nifty_sgx['datetime'] = pd.to_datetime(nifty_sgx['datetime'])
    return nifty_sgx

def calculate_metrics(data):
    """Calculate trading metrics from 15:30 IST"""
    if data.empty:
        return None
    
    data_copy = data.copy()
    # Convert UTC to IST
    data_copy['datetime_ist'] = data_copy['datetime'].dt.tz_localize('UTC').dt.tz_convert(IST)
    data_copy['time'] = data_copy['datetime_ist'].dt.time
    data_copy['date'] = data_copy['datetime_ist'].dt.date
    target_time = datetime.strptime("15:30:00", "%H:%M:%S").time()
    
    fifteen_thirty_rows = data_copy[data_copy['time'] == target_time]
    
    if fifteen_thirty_rows.empty:
        data_copy['time_seconds'] = data_copy['datetime_ist'].dt.hour * 3600 + data_copy['datetime_ist'].dt.minute * 60
        target_seconds = 15 * 3600 + 30 * 60
        filtered = data_copy[data_copy['time_seconds'] >= target_seconds]
        if filtered.empty:
            return None
        
        filtered_sorted = filtered.sort_values('datetime', ascending=False)
        open_value = filtered_sorted.iloc[0]['close']
        open_datetime = filtered_sorted.iloc[0]['datetime_ist']
    else:
        fifteen_thirty_rows_sorted = fifteen_thirty_rows.sort_values('datetime', ascending=False)
        open_value = fifteen_thirty_rows_sorted.iloc[0]['close']
        open_datetime = fifteen_thirty_rows_sorted.iloc[0]['datetime_ist']
    
    # Convert open_datetime back to UTC for filtering
    open_datetime_utc = open_datetime.astimezone(timezone.utc).replace(tzinfo=None)
    data = data[data['datetime'] >= open_datetime_utc]
    
    highafterclose = data['high'].max()
    lowafterclose = data['low'].min()
    cmp = data.iloc[-1]['close']
    change = cmp - open_value
    change_pct = (change / open_value) * 100
    
    # Get current time in IST
    current_time_ist = datetime.now(IST)
    
    return {
        'openDateTime': open_datetime.strftime('%Y-%m-%d %H:%M:%S IST'),
        'openValue': round(float(open_value), 2),
        'highAfterClose': round(float(highafterclose), 2),
        'lowAfterClose': round(float(lowafterclose), 2),
        'cmp': round(float(cmp), 2),
        'change': round(float(change), 2),
        'changePercent': round(float(change_pct), 2),
        'lastUpdated': current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')
    }

@app.route('/')
def home():
    """Health check endpoint"""
    return jsonify({
        'status': 'online',
        'service': 'Gift NIFTY API',
        'version': '1.0'
    })

def fetch_and_cache_data():
    """Background task to fetch data every 1 minute"""
    global cached_data
    
    while not thread_stop_event.is_set():
        try:
            current_time_ist = datetime.now(IST)
            print(f"\n{'='*70}")
            print(f"[{current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')}] 🔄 Fetching NIFTY data...")
            data = get_stock_data()
            metrics = calculate_metrics(data)
            
            if metrics:
                cached_data['data'] = metrics
                cached_data['last_updated'] = current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')
                cached_data['error'] = None
                
                # Display all metrics
                print(f"[{current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')}] ✅ Data updated successfully!")
                print(f"{'='*70}")
                print(f"📅 Open Date & Time    : {metrics['openDateTime']}")
                print(f"💰 Open Value          : {metrics['openValue']}")
                print(f"📈 High After Close    : {metrics['highAfterClose']}")
                print(f"📉 Low After Close     : {metrics['lowAfterClose']}")
                print(f"💹 CMP                 : {metrics['cmp']}")
                print(f"📊 Change              : {metrics['change']} ({metrics['changePercent']}%)")
                print(f"{'='*70}")
                print(f"⏰ Next update in 60 seconds...")
            else:
                cached_data['error'] = 'No data available'
                print(f"[{current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')}] ❌ No data available")
                
        except Exception as e:
            current_time_ist = datetime.now(IST)
            cached_data['error'] = str(e)
            print(f"[{current_time_ist.strftime('%Y-%m-%d %H:%M:%S IST')}] ❌ Error: {str(e)}")
        
        # Wait for 60 seconds (1 minute) before next fetch
        thread_stop_event.wait(60)

def start_background_thread():
    """Start the background data fetching thread"""
    global background_thread
    if background_thread is None or not background_thread.is_alive():
        background_thread = threading.Thread(target=fetch_and_cache_data, daemon=True)
        background_thread.start()
        print("🚀 Background data fetcher started!")

def stop_background_thread():
    """Stop the background thread gracefully"""
    thread_stop_event.set()
    if background_thread is not None:
        background_thread.join(timeout=5)
        print("🛑 Background data fetcher stopped!")

# Register cleanup on exit
atexit.register(stop_background_thread)

# Start background thread when module loads (for gunicorn workers)
start_background_thread()

@app.route('/api/nifty')
def get_nifty_data():
    """Main API endpoint to get cached NIFTY SGX data"""
    global cached_data
    
    if cached_data['error']:
        return jsonify({
            'success': False,
            'error': cached_data['error'],
            'lastUpdated': cached_data['last_updated']
        }), 500
    
    if cached_data['data'] is None:
        return jsonify({
            'success': False,
            'error': 'Data is being loaded, please wait...',
            'lastUpdated': None
        }), 503
    
    return jsonify({
        'success': True,
        'data': cached_data['data'],
        'cachedAt': cached_data['last_updated']
    })

@app.route('/api/status')
def get_status():
    """Check background task status"""
    return jsonify({
        'status': 'running',
        'lastUpdated': cached_data['last_updated'],
        'hasData': cached_data['data'] is not None,
        'hasError': cached_data['error'] is not None,
        'error': cached_data['error']
    })

if __name__ == '__main__':
    # Start Flask app
    app.run(debug=True, host='0.0.0.0', port=5000)

