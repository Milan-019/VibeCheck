const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// CORS middleware to allow requests from frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});
const PORT = 5000;

app.use(express.json());

app.post('/log-winner', (req, res) => {
  const { winner, names, score } = req.body;
  const logLine = `[${new Date().toISOString()}] Winner: ${winner} | Names: ${names} | Score: ${score}%\n`;
  fs.appendFileSync(path.join(__dirname, 'winner-log.txt'), logLine);
  console.log(logLine.trim());
  res.status(200).json({ message: 'Winner logged' });
});

app.listen(PORT, () => {
  console.log(`Winner logger backend running on http://localhost:${PORT}`);
});
