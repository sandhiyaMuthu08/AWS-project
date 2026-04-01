const express = require('express');
const path = require('path');
const app = express();

// Serve the React build folder
app.use(express.static(path.join(__dirname, 'build')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.send("Web Tier is Healthy");
});

// API gateway - forward all /api requests to internal LB
app.use('/api', (req, res) => {
  const internalLB = 'http://internal-app-internal-1364881095.us-east-1.elb.amazonaws.com';
  res.redirect(internalLB + req.url);
});

// Start web-tier backend
app.listen(4000, "0.0.0.0", () => {
  console.log("Web-Tier running on port 4000");
});