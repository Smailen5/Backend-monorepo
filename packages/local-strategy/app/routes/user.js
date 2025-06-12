const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  // Controllo se username è null, undefined o stringa vuota per evitare errori
  const html = `<h3>Ciao ${
    !req.user.username || req.user.username.trim() === ''
      ? 'Mr. Nobody'
      : req.user.username.charAt(0).toUpperCase() + req.user.username.slice(1)
  } <br><a href='/logout'>Effettua il logout</a></h3>`;
  res.send(html);
});

router.get('/dashboard-2', (req, res) => {
  const html = `<h3>Ciao ${
    !req.user.username || req.user.username.trim() === ''
      ? 'Mr. Nobody'
      : req.user.username.charAt(0).toUpperCase() + req.user.username.slice(1)
  } <br><a href='/logout'>Effettua il logout</a></h3>`;
  res.send(html);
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
