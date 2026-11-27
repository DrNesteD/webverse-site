import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Technology from './models/Technology.js';
import { seedTechnologies } from './seed.js';
import { sqlPool } from './sql.js';

export const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({
  status: 'ok', service: 'webverse-api', database: mongoose.connection.readyState === 1 ? 'mongodb-connected' : 'seed-mode'
}));

app.get('/api/technologies', async (req, res, next) => {
  try {
    const { category, q } = req.query;
    let records = seedTechnologies;
    if (mongoose.connection.readyState === 1) {
      const stored = await Technology.find().sort({ order: 1 }).lean();
      if (stored.length) records = stored;
    }
    if (category && category !== 'all') records = records.filter(item => item.category === category);
    if (q) {
      const query = String(q).toLocaleLowerCase();
      records = records.filter(item => [item.name, item.subtitle, item.description, ...(item.tags || [])].join(' ').toLocaleLowerCase().includes(query));
    }
    res.json(records);
  } catch (error) { next(error); }
});

app.get('/api/technologies/:id', async (req, res, next) => {
  try {
    let record = null;
    if (mongoose.connection.readyState === 1) record = await Technology.findOne({ id: req.params.id }).lean();
    record ||= seedTechnologies.find(item => item.id === req.params.id);
    if (!record) return res.status(404).json({ error: 'technology_not_found' });
    res.json(record);
  } catch (error) { next(error); }
});

app.get('/api/sql/health', async (_req, res) => {
  if (!sqlPool) return res.status(503).json({ status: 'not-configured', service: 'postgresql' });
  try { await sqlPool.query('SELECT 1'); return res.json({ status: 'ok', service: 'postgresql' }); }
  catch { return res.status(503).json({ status: 'unavailable', service: 'postgresql' }); }
});

app.get('/api/architecture', (_req, res) => res.json({
  frontend: ['React', 'TypeScript', 'Bootstrap', 'CSS Grid', 'Flexbox'],
  backend: ['Node.js', 'Express', 'Python API', 'Java API'],
  databases: ['MongoDB', 'SQL schema'],
  delivery: ['Jest', 'Git', 'GitHub Actions', 'Docker', 'Deployment']
}));

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'internal_server_error' });
});
