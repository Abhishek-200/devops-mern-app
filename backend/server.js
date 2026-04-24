const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend Running 🚀');
});

app.get('/api/test', (req, res) => {
  res.json({ message: "API working perfectly" });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
