const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware Configuration
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set your absolute authentication token key baseline
const SECRET_KEY = process.env.API_KEY || "sanjay_power_2026";

// Global In-Memory Database Dictionary Layout
let telemetryDatabase = {
    laptop: { percentage: 0, isCharging: false, lastSynced: "--:--:--" },
    mobile: { percentage: 0, isCharging: false, lastSynced: "--:--:--" }
};

// Security Gatekeeper Helper function
function isAuthorized(req) {
    return req.headers['x-api-key'] === SECRET_KEY;
}

// ==============================================================================
// 💻 PATH ROUTE 1: LAPTOP TELEMETRY ENDPOINT
// ==============================================================================
app.post('/api/laptop/battery', (req, res) => {
    if (!isAuthorized(req)) return res.status(403).json({ error: "Unauthorized" });

    const { percentage, isCharging } = req.body;
    telemetryDatabase.laptop = {
        percentage: parseInt(percentage) || 0,
        isCharging: Boolean(isCharging),
        lastSynced: new Date().toLocaleTimeString()
    };
    return res.status(200).json({ message: "Laptop state updated safely" });
});

// ==============================================================================
// 📱 PATH ROUTE 2: MOBILE TELEMETRY ENDPOINT
// ==============================================================================
app.post('/api/mobile/battery', (req, res) => {
    if (!isAuthorized(req)) return res.status(403).json({ error: "Unauthorized" });

    const { percentage, isCharging } = req.body;
    telemetryDatabase.mobile = {
        percentage: parseInt(percentage) || 0,
        isCharging: Boolean(isCharging),
        lastSynced: new Date().toLocaleTimeString()
    };
    return res.status(200).json({ message: "Mobile state updated safely" });
});

// ==============================================================================
// 📊 PATH ROUTE 3: WEB DASHBOARD DATA GATEWAY
// ==============================================================================
app.get('/api/all-telemetry', (req, res) => {
    if (!isAuthorized(req)) return res.status(403).json({ error: "Unauthorized" });
    return res.status(200).json(telemetryDatabase);
});

// ==============================================================================
// 🐧 PATH ROUTE 4: OPTIMIZED DESKTOP TASKBAR ENDPOINT
// ==============================================================================
app.get('/api/desktop/view', (req, res) => {
    if (!isAuthorized(req)) return res.status(403).send("Unauthorized");
    // Directly dumps only the phone segment to keep parsing ultra-fast
    return res.status(200).json(telemetryDatabase.mobile);
});

// Root Route layout to automatically point browsers to your index dashboard page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Telemetry hub routing grid running on port ${PORT}`);
});