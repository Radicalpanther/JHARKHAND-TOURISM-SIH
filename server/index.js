import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ecoCatalog, culturalCatalog } from '../src/data/content.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const districts = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/data/districts.json'), 'utf8'),
);
const dataDir = path.join(__dirname, 'data');
const pledgesFile = path.join(dataDir, 'pledges.json');
const bookingsFile = path.join(dataDir, 'bookings.json');
const distDir = path.join(__dirname, '..', 'dist');

fs.mkdirSync(dataDir, { recursive: true });

function readList(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [];
  }
}

function writeList(file, list) {
  fs.writeFileSync(file, JSON.stringify(list, null, 2));
}

function matchesQuery(item, q) {
  const hay = JSON.stringify(item).toLowerCase();
  return hay.includes(q);
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'johar-jharkhand-api', districts: districts.length });
});

app.get('/api/districts', (_req, res) => {
  res.json({ districts });
});

app.get('/api/districts/:slug', (req, res) => {
  const district = districts.find((d) => d.slug === req.params.slug);
  if (!district) return res.status(404).json({ error: 'District not found' });
  res.json({ district });
});

app.get('/api/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  if (!q) {
    return res.json({ districts, eco: ecoCatalog, cultural: culturalCatalog });
  }
  res.json({
    districts: districts.filter((d) => matchesQuery(d, q)),
    eco: ecoCatalog.filter((d) => matchesQuery(d, q)),
    cultural: culturalCatalog.filter((d) => matchesQuery(d, q)),
  });
});

app.get('/api/eco', (req, res) => {
  const category = String(req.query.category || '').toLowerCase();
  const items = category
    ? ecoCatalog.filter((item) => item.category === category)
    : ecoCatalog;
  res.json({ items });
});

app.get('/api/cultural', (req, res) => {
  const category = String(req.query.category || '').toLowerCase();
  const items = category
    ? culturalCatalog.filter((item) => item.category === category)
    : culturalCatalog;
  res.json({ items });
});

app.post('/api/pledge', (req, res) => {
  const { name, email, tenets } = req.body || {};
  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  const entry = {
    id: `eco-${Date.now()}`,
    name: String(name).trim(),
    email: String(email || '').trim(),
    tenets: Array.isArray(tenets) ? tenets : ['trace', 'artisans', 'sarna'],
    issuedAt: new Date().toISOString(),
  };
  const list = readList(pledgesFile);
  list.push(entry);
  writeList(pledgesFile, list);
  res.json({ ok: true, pass: entry });
});

app.post('/api/bookings', (req, res) => {
  const { name, email, type, district, date, notes, phone } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }
  const entry = {
    id: `book-${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim(),
    phone: String(phone || '').trim(),
    type: String(type || 'homestay'),
    district: String(district || ''),
    date: String(date || ''),
    notes: String(notes || ''),
    createdAt: new Date().toISOString(),
  };
  const list = readList(bookingsFile);
  list.push(entry);
  writeList(bookingsFile, list);
  res.json({ ok: true, booking: entry });
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => {
  console.log(`Johar Jharkhand API on http://localhost:${PORT}`);
});
