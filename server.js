const express = require('express');
const fs = require('fs');

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get('/players', (req, res) => {
    const data = JSON.parse(fs.readFileSync('data.json'));
    res.json(data);
});

app.post('/add-player', (req, res) => {
    const newPlayer = req.body;

    let data = JSON.parse(fs.readFileSync('data.json'));

    data.push(newPlayer);

    fs.writeFileSync('data.json', JSON.stringify(data, null, 2));

    res.json({message: "Player added"});
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});