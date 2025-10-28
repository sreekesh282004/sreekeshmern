const http = require('http');

const data = JSON.stringify({ title: 'E2E Test Book', author: 'Agent', genre: 'Dev', price: 7.5 });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/books',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => { console.log('STATUS:', res.statusCode); console.log(body); });
});

req.on('error', (e) => { console.error('problem with request:', e.message); });

req.write(data);
req.end();
