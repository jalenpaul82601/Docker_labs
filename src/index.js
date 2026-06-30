const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;
const users = [];

app.use(bodyParser.json());

app.get(`/`, (req, res) => {
    res.send('Hello, World!');
});

//get registered users
app.get('/users', (req, res) => {
    return res.json({users});
});

//register new user
app.post('/users', (req, res) => {
    const newUserID = req.body.newUserID;
    if (!newUserID) {
        return res.status(400).json({ error: 'Missin user ID' });
    }

    if (users.includes(newUserID)) {
        return res.status(400).json({ send: 'User ID already exists' });
    }

    users.push(newUserID);
    return res.status(201).send({ message: 'User registered successfully' });
});
//get registered user
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});