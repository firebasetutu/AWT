const http = require('http');
http.createServer((req,res) => {
    res.end('Welcome to Server');
}).listen(3000);