const express = require('express');
const router = express.Router();
const passport = require('../config/passport-config');

router.get('/login', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/user/dashboard');
  res.render('login', { message: req.flash('error') });
});

router.post(
  '/login',
  passport.authenticate('local-login', {
    successRedirect: '/user/dashboard',
    failureRedirect: '/login',
    failureFlash: true,
  })
);

router.get(
  '/google-auth',
  passport.authenticate('google', {
    scope: ['openid', 'email'],
  })
);

router.get(
  '/google-auth-redirect',
  passport.authenticate('google'),
  (req, res) => {
    console.log('Siamo in Google auth redirect');
    res.send('Login con Google effettuato con successo');
  }
);

router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) return next(err);
  });
  res.redirect('/login');
});

module.exports = router;
