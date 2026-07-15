const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Your existing API and routes below...
app.get('/api/stats', (req, res) => {
    res.json({
        quizzesCompleted: 24,
        practiceSessions: 15,
        gamesWon: 8,
        progressPercent: 78
    });
});

// IMPORTANT: Change this to serve login.html by default
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 CyberQuest is live at http://localhost:${PORT}`);
});