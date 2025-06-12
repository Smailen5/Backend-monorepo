const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  res.render('dashboard', { username: req.user.username });
});

router.get('/dashboard-2', (req, res) => {
  res.render('dashboard-2', { username: req.user.username });
});

// Aggiorna l'username dell'utente
router.patch('/patch/user/username', async (req, res) => {
  const { username } = req.body;
  // Controllo se username è null, undefined o stringa vuota per evitare errori
  if (!username || username.trim() === '')
    return res.status(400).json({ error: 'Username non valido' });
  // Controllo se l'utente esiste
  const user = await DB.userCollection.findOne({ _id: req.user._id });
  if (!user) return res.status(404).json({ error: 'Utente non trovato' });
  // Aggiorno l'username
  user.username = username;
  // Aggiorno l'utente nel db
  const ris = await DB.userCollection.updateOne(
    { _id: req.user._id },
    { $set: { username } }
  );
  // Controllo se l'aggiornamento è stato effettuato con successo
  if (ris.acknowledged)
    res.status(200).json({ message: 'Username aggiornato con successo' });
  else
    res.status(500).json({ error: "Errore nell'aggiornamento dell'username" });
});

module.exports = router;
