const express = require('express');
const app = express();
const os = require('os');
const port = 80;
const color = process.env.COLOR || 'red';


app.get('/', (req, res) => {
  res.send(`<h1 style="color: ${color};">Hello World color ${color}!</h1><p>Hostname: ${os.hostname()}</p>`);
});

app.get('/api', (req, res) => {
  res.json({ color: color, hostname: os.hostname() });
}); 

app.listen(port, () => {
  console.log(`Color Api app listening on port ${port}`);
});