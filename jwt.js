const express = require('express')
const app = express();
const jwt = require('jsonwebtoken');
const key = "MYsecretKey"
const port = 5500

const dbuser = {
    "username": "Wasif",
    "password": "123"
};

app.use(express.json());

// ❌ was app.port — fixed to app.post
app.post("/", function(req, res) {
    const { username, password } = req.body;

    if (username === dbuser.username && password === dbuser.password) {
        jwt.sign(dbuser, key, function(err, token) {
            if (err) {
                return res.status(500).send("Error generating token");
            }
            res.json({ token });
        });
    } else {
        res.status(401).send("Invalid Credentials");
    }
});

app.listen(port, function() {
    console.log("Server Started : " + port);
});
