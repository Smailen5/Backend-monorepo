import axios from 'axios';
import { env } from '../../config/env.js';

export const chatPost = async (req, res) => {
  const { prompt } = req.body;

  if(!prompt) {
    return res.status(400).json({ error: 'Il prompt è obbligatorio' });
  }

  try {
    // Chiamata all'IA locale (Ollama di default)
    const response = await axios.post(env.AI_URL, {
      model: env.MODEL,
      prompt: prompt,
      stream: false,
    });

    res.json(response.data);
  } catch (error) {
    console.error("Errore durante la chiamata all'IA: ", error.message);
    res.status(500).json({
      error: "Errore durante la comunicazione con l'IA locale",
      details: error.message,
    });
  }
};
