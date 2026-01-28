import express from 'express';
import { env } from './config/env.js';
import { corsMiddleware, authenticate } from './middleware/index.js';
import { chatPost } from './controllers/post/chat-post.js';
import { validateEnv } from './config/validateEnv.js';

// Validazione delle variabili prima di iniziare
validateEnv();
const app = express();

// Configurazione CORS per permettere richieste da Netlify
app.use(corsMiddleware);

app.use(express.json());

// Rotta base per test
app.get('/', (req, res) => {
  res.send('AI Bridge Server is running!');
});

// Endpoint POST per la chat (Punto 3 del piano)
app.post('/api/chat', authenticate, chatPost);

app.listen(env.PORT, () => {
  console.log(`Server AI in ascolto sulla porta ${env.PORT}`);
  console.log(`Puntando a IA locale: ${env.AI_URL}`);
});
