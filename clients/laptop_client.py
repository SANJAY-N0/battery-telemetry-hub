import time
import psutil
import requests

# Pointing to the distinct laptop target location path
URL = "https://battery-mointer-oope.vercel.app/api/laptop/battery"
HEADERS = {
    "X-API-KEY": "sanjay_power_2026",
    "Content-Type": "application/json"
}

print("🚀 Laptop Client Ingestion Loop Connected...")

while True:
    try:
        battery = psutil.sensors_battery()
        if battery:
            payload = {
                "percentage": int(battery.percent),
                "isCharging": bool(battery.power_plugged)
            }
            
            res = requests.post(URL, json=payload, headers=HEADERS)
            print(f"💻 Synced Laptop: {battery.percent}% | Status Code: {res.status_code}")
    except Exception as e:
        print(f"🚨 Network Connection dropped: {e}")
        
    time.sleep(60)