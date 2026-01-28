import { env } from '../config/env.js';

export const authenticate = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (apiKey && apiKey === env.API_KEY) {
    next();
  } else {
    res.status(401).json({ error: 'Non autorizzato. API Key mancante o errata.'});
  }
};
