const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3001;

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
