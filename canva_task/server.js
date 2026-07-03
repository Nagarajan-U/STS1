// server.js
const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());


app.use(express.urlencoded({ extended: true }));


let usersCollection = [
    { id: 1, name: "Nagarajan U", role: "Developer" },
    { id: 2, name: "Ramkumar", role: "Developer" }
];

app.get('/api/users', (req, res) => {
    res.status(200).json(usersCollection);
});


app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const targetUser = usersCollection.find(user => user.id === userId);

    if (!targetUser) {
        
        return res.status(404).json({ error: `User with ID ${userId} not found.` });
    }

    res.status(200).json(targetUser);
});

app.post('/api/users', (req, res) => {
    const { name, role } = req.body;

    
    if (!name || !role) {
        return res.status(400).json({ error: "Missing required profile fields: name and role are mandatory." });
    }

    const newUser = {
        id: usersCollection.length + 1,
        name: name,
        role: role
    };

    usersCollection.push(newUser);
    
    
    res.status(201).json(newUser);
});


app.use((req, res, next) => {
    res.status(404).json({ error: "Endpoint route not found on this server structure." });
});


const server = app.listen(PORT, () => {
    console.log(`🚀 Task 2 Server executing smoothly on port ${PORT}`);
});

module.exports = server;