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

module.exports = router;
