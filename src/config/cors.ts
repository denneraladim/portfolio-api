import cors from 'cors';

const origens = (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
  .split(',')
  .map((origem) => origem.trim().replace(/\/$/, ''))
  .filter(Boolean);

export const corsConfigurado = cors({
  origin: origens,
  methods: ['GET'],
  allowedHeaders: ['Content-Type'],
});
