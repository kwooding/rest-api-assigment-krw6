const express = require('express');
const {v4: uuid } = require('uuid');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// **************************************************************
// Put your implementation here
// If necessary to add imports, please do so in the section above




const users = [];

// Create user using POST /users
app.post('/users', (req, res) => {
    const { name, email } = req.body || {};
    if (!name || !email) {
        return res.status(400).json({ error: 'name and email are required' });
    }
    const user = { id: uuid(), name, email };
    users.push(user);
    return res.status(201).json(user);
});

// Get user by ID using GET /users/:id
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.status(200).json(user);
});

// Update user by ID using PUT /users/:id
app.put('/users/:id', (req, res) => {
    const { name, email } = req.body || {};
    if (!name || !email) {
        return res.status(400).json({ error: 'name and email are required' });
    }
    const idx = users.findIndex(u => u.id === req.params.id);
    if (idx === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users[idx] = { id: users[idx].id, name, email };
    return res.status(200).json(users[idx]);
});

// Delete user by ID using DELETE /users/:id
app.delete('/users/:id', (req, res) => {
    const idx = users.findIndex(u => u.id === req.params.id);
  if (idx === -1){
    return res.status(404).json({ error: 'User not found' });
  } 

  users[idx] = users[users.length - 1];
  users.pop();

  return res.status(204).send();
});

// Do not touch the code below this comment
// **************************************************************

// Start the server (only if not in test mode)
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app; // Export the app for testing