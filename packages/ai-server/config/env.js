import dotenv from 'dotenv';

dotenv.config();

export const env = {
  PORT: process.env.PORT,
  AI_URL: process.env.AI_URL,
  MODEL: process.env.MODEL,
  API_KEY: process.env.API_KEY,
  ALLOWED_ORIGIN: process.env.ALLOWED_ORIGIN
};
