import cors from 'cors';
import { env } from '../config/env.js';

export const corsOptions = {
  origin: env.ALLOWED_ORIGIN || '*', //! Permette tutti le origini per il momento
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'x-api-key'],
};

export const corsMiddleware = cors(corsOptions)
