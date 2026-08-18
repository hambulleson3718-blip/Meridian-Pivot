const http = require('node:http');

const PORT = 3000;

const WEBHOOK_SECRET = 'meridian-secret-123';

const server = http.createServer((req, res) => {
  console.log('Request:', req.method, req.url);

  // Only accept POST requests to /api/data
  if (req.method === 'POST' && req.url === '/api/data') {
    // Verify the webhook secret
    const receivedSecret = req.headers['x-webhook-secret'];

    if (receivedSecret !== WEBHOOK_SECRET) {
      console.log('Webhook verification failed');
      res.writeHead(401, {
        'Content-Type': 'application/json'
      });
      res.end(JSON.stringify({
        error: 'Unauthorized: invalid webhook secret'
      }));
      return;
    }

    console.log('Webhook verification successful');

    let body = '';

    // Collect the incoming data
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    // Process the complete request
    req.on('end', () => {
      try {
        const parsedData = JSON.parse(body);
        console.log('Parsed data:', parsedData);
        res.writeHead(200, {
          'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
          message: 'Data received successfully!',
          yourData: parsedData
        }));
      } catch (error) {
        res.writeHead(400, {
          'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
          error: 'Invalid JSON payload'
        }));
      }
    });
  } else {
    res.writeHead(404, {
      'Content-Type': 'text/plain'
    });
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
