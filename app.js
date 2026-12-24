const http = require('http');
const greet = require('./logic');
http.createServer((req, res) => res.end(greet('Ali'))).listen(3000);
