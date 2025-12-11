const express = require('express');
const app = express();
app.use(express.json());
let users = [{ id: 1, name: "Harshini" }];
app.get('/users', (req, res) => res.json(users));
app.post('/users',  (req, res) => {
    const newUser = {id: user.length+1, ...req.body };
    users.push(newUser);
    res.json(newUser);
});
app.listen(3000, () => console.log('Express demo running on http://localhost:3000'));
