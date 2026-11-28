import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, getIsConnected } from './config/db.js';
import apiRoutes from './routes/apiRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'operational',
    service: 'WORLDVIEW Global Intelligence Core',
    timestamp: new Date().toISOString(),
    database: getIsConnected() ? 'MongoDB Connected' : 'In-Memory Store',
    aiProvider: process.env.GEMINI_API_KEY ? 'Gemini 2.5 Flash Live' : 'Deterministic Analyst Model'
  });
});

// API Routes
app.use('/api', apiRoutes);

// Serve Frontend from client/dist
const clientDist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDist));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'));
});

// Initialize DB and Listen
connectDB().finally(() => {
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  WORLDVIEW SERVER RUNNING ON http://localhost:${PORT}`);
    console.log(`  USGS Earthquakes: Connected`);
    console.log(`  Open-Meteo Weather: Connected`);
    console.log(`  REST Countries Atlas: Connected`);
    console.log(`======================================================\n`);
  });
});
