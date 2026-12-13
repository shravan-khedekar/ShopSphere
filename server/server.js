
const express = require('express');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
    
// Home API
app.get('/', (req, res) => {
  res.send('Welcome to ShopSphere Backend API!');
});

// Start server
app.listen(PORT, () => {
  console.log(`ShopSphere server running on http://localhost:${PORT}`);
});
