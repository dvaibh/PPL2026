const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Frontend files serve karega

// Data file ka path
const dataPath = path.join(__dirname, 'data.json');

// Data read karne ka function
function readData() {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
}

// Data save karne ka function
function saveData(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// API: Points Table Get Karo
app.get('/api/points', (req, res) => {
    const data = readData();
    res.json(data.pointsTable);
});

// API: Points Update Karo - Admin Ke Liye
app.post('/api/points/update', (req, res) => {
    const data = readData();
    data.pointsTable = req.body;
    saveData(data);
    res.json({ message: 'Points Table Updated!', success: true });
});

// API: Schedule Get Karo
app.get('/api/schedule', (req, res) => {
    const data = readData();
    res.json(data.schedule);
});

// API: Schedule Update Karo - Admin Ke Liye
app.post('/api/schedule/update', (req, res) => {
    const data = readData();
    data.schedule = req.body;
    saveData(data);
    res.json({ message: 'Schedule Updated!', success: true });
});

// Admin page serve karo
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.listen(PORT, () => {
    console.log(`PPL Server running on http://localhost:${PORT} 🏏`);
    console.log(`Admin Panel: http://localhost:${PORT}/admin`);
});