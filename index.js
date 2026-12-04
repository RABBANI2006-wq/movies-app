import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import mongoose from 'mongoose';
import { WebSocketServer, WebSocket } from 'ws';
import Movie from './models/Movie.js';
import seed from './seed.js';

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

const broadcast = (msg) => {
  const data = JSON.stringify(msg);
  wss.clients.forEach((c) => c.readyState === WebSocket.OPEN && c.send(data));
};

wss.on('connection', (ws) => {
  broadcast({ type: 'viewers', count: wss.clients.size });
  ws.on('message', (raw) => {
    try {
      const m = JSON.parse(raw);
      if (m.type === 'watching') broadcast({ type: 'watching', title: String(m.title).slice(0, 80) });
    } catch {}
  });
  ws.on('close', () => broadcast({ type: 'viewers', count: wss.clients.size }));
});

app.get('/api/movies', async (req, res) => {
  const { q, genre } = req.query;
  const filter = {};
  if (q) filter.title = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  if (genre && genre !== 'All') filter.genre = genre;
  res.json(await Movie.find(filter).sort({ createdAt: -1 }));
});

app.get('/api/movies/:id', async (req, res) => {
  const m = await Movie.findById(req.params.id).catch(() => null);
  m ? res.json(m) : res.status(404).json({ error: 'Not found' });
});

app.post('/api/movies', async (req, res) => {
  const m = await Movie.create(req.body);
  broadcast({ type: 'movie:new', movie: m });
  res.status(201).json(m);
});

app.post('/api/movies/:id/rate', async (req, res) => {
  const score = Number(req.body.score);
  if (!(score >= 1 && score <= 5)) return res.status(400).json({ error: 'score must be 1-5' });
  const m = await Movie.findByIdAndUpdate(
    req.params.id,
    { $inc: { ratingSum: score, ratingCount: 1 } },
    { new: true }
  );
  if (!m) return res.status(404).json({ error: 'Not found' });
  broadcast({ type: 'movie:rated', movie: m, score });
  res.json(m);
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/moviesapp').then(async () => {
  if (!(await Movie.countDocuments())) await Movie.insertMany(seed);
  server.listen(PORT, () => console.log(`API + WS on http://localhost:${PORT}`));
}).catch((e) => { console.error('Mongo error:', e.message); process.exit(1); });
