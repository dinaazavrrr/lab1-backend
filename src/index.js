const express = require('express');
const pkg = require('../package.json');


const app = express();
const PORT = process.env.PORT || 8080; // Render sets PORT automatically


// Simple greeting endpoint ("welcomes the user")
app.get('/', (req, res) => {
res.json({ message: 'Hello from Lab 1 backend! 👋', hint: 'Try /healthcheck' });
});


// Healthcheck endpoint required by the lab
app.get('/healthcheck', (req, res) => {
res.status(200).json({
status: 'ok',
service: 'lab1-backend',
version: pkg.version,
time: new Date().toISOString(),
uptimeSeconds: Number(process.uptime().toFixed(3))
});
});


app.listen(PORT, () => {
console.log(` Server listening on http://0.0.0.0:${PORT}`);
});