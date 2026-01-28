import { env } from './env.js';

export const validateEnv = () => {
  const requiredEnv = [
    'PORT',
    'AI_URL',
    'MODEL',
    'API_KEY',
    'ALLOWED_ORIGIN',
  ];

  for (const key of requiredEnv) {
    if(!env[key] || env[key].trim() === '' || env[key] === undefined) {
      throw new Error(`La variabile ${key} è obbligatoria ma non è definita`);
    }
  };

  console.log("Tutte le variabili d'ambiente sono configurate correttamente");
};
