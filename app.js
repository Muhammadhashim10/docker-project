
const express = require('express');
const os = require('os');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Docker CI/CD Pipeline</h1>
        <h2>Application Version 2.0</h2>
        <p>Application successfully updated!</p>
        <p>Powered by Node.js and Docker</p>
        <p>Container ID: ${os.hostname()}</p>
        <p>Deployment Time: ${new Date().toISOString()}</p>
    `);
});

app.get('/about', (req, res) => {
    res.send('This application uses Docker and GitHub Actions.');
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        version: '2.0',
        container: os.hostname()
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Version 2.0 running on port 3000');
});
