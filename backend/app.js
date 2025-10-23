import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Simulate CPU and RAM usage data
app.get('/api/resources', (req, res) => {
  const now = new Date();
  const data = Array.from({ length: 10 }).map((_, i) => ({
    time: new Date(now.getTime() - (10 - i) * 5000),
    cpu: Math.floor(Math.random() * 100),
    ram: Math.floor(Math.random() * 100)
  }));
  res.json(data);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
