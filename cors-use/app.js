const express = require('express');
const app = express();  

// Enable CORS for all routes
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://www.example.com');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Define your API routes
app.get('/api/data', (req, res) => {
  // Handle the API request and send the response
  res.json({ message: 'Hello from the API!' });
});

// Start the server
app.listen(3000, () => {
  console.log('API server is running on port 3000');
});