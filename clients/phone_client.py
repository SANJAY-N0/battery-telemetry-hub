import time
import subprocess
import json
import requests

# Pointing to the distinct mobile target location path
URL = "https://battery-mointer-oope.vercel.app/api/mobile/battery"
HEADERS = {
    "X-API-KEY": "sanjay_power_2026",
    "Content-Type": "application/json"
}

print("📱 Mobile Client Ingestion Loop Connected...")

while True:
    try:
        # 1. Fetch system sensor arrays via Termux core hooks
        cmd = subprocess.run(['termux-battery-status'], capture_output=True, text=True)
        
        if cmd.returncode == 0:
            data = json.loads(cmd.stdout)
            pct = int(data.get("percentage", 0))
            charging = (data.get("status") == "CHARGING")
            
            payload = {
                "percentage": pct,
                "isCharging": charging
            }
            
            # 2. Forward parameters safely up to the central server node
            res = requests.post(URL, json=payload, headers=HEADERS)
            print(f"☁️ Synced Mobile: {pct}% | Status Code: {res.status_code}")
            
    except Exception as e:
        print(f"🚨 Sensor Read Interruption: {e}")
        
    time.sleep(60)