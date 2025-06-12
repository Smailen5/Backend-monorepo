const express = require('express');
const router = express.Router();
const DB = require('../config/db-connection');

router.get('/dashboard', (req, res) => {
  const successMessage = req.flash('success');
  const errorMessage = req.flash('error');

  res.render('dashboard', {
    username: req.user.username,
    message: successMessage || errorMessage,
    messageType: successMessage ? 'success' : 'error'
  });
});

router.get('/dashboard-2', (req, res) => {
  res.render('dashboard-2', {
    username: req.user.username,
    message: req.flash('success') || req.flash('error'),
  });
});

// Aggiorna l'username dell'utente
router.post('/username', async (req, res) => {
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
  if (ris.acknowledged) {
    req.flash('success', 'Username aggiornato con successo');
    res.redirect('/user/dashboard');
  } else {
    req.flash('error', "Errore nell'aggiornamento dell'username");
    res.redirect('/user/dashboard');
  }
});

module.exports = router;
