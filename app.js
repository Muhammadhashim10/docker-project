
const express = require('express');
const os = require('os');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Docker CI/CD Successfully Implemented!</h1>
        <h2>Application Version 3.0</h2>
        <p>Developer: Hashim Hafeez</p>
        <p>Automatically built using GitHub Actions.</p>
        <p>Image stored on Docker Hub.</p>
        <p>Container: ${os.hostname()}</p>
    `);
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        version: '3.0'
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Version 3.0 is running');
});
