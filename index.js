var express = require('express');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('<h1>About Page</h1><p>This is the about page.</p>');
});

app.get('/login', (req, res) => {
  res.send('<h1>Login Page</h1><p>This is the login page.</p>');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});