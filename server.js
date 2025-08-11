const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Route 1: Home
app.get('/', (req, res) => {
    res.send('Welcome to the Sample Node.js + Express API!');
});

// Route 2: Get all users from JSON file
app.get('/users', (req, res) => {
    const dataPath = path.join(__dirname, 'data', 'users.json');
    const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    res.json(users);
});

// Route 3: Add a new user
app.post('/users', (req, res) => {
    const dataPath = path.join(__dirname, 'data', 'users.json');
    const users = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

    const newUser = req.body;
    users.push(newUser);

    fs.writeFileSync(dataPath, JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'User added successfully', user: newUser });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
