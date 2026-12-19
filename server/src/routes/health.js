import express from 'express';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

router.get('/', (_req, res) => {
  const db = getDbStatus();
  res.json({
    status: 'ok',
    service: 'hidden-kumaon-api',
    timestamp: new Date().toISOString(),
    database: db.connected ? 'connected' : 'disconnected',
    note: db.connected
      ? 'API and MongoDB connected.'
      : 'MongoDB not connected yet. Configure MONGODB_URI in server/.env to persist enquiries and content.',
  });
});

export default router;
