const express = require('express');
const passport = require('passport');
const router = express.Router();
const User = require('../models/user');

router.get('/register', (req, res) => {
  res.render('auth/register');
});

router.post('/register', async (req, res) => {
  try {
    const { username, password, favoriteAuthor } = req.body;
    const user = new User({ username, password, favoriteAuthor });
    await user.save();
    req.login(user, err => {
      if (err) return next(err);
      req.flash('success', 'Welcome!');
      res.redirect('/books');
    });
  } catch (err) {
    req.flash('error', 'Registration failed. Username may be taken.');
    res.redirect('/register');
  }
});

router.get('/login', (req, res) => {
  res.render('auth/login');
});

router.post('/login', passport.authenticate('local', {
  failureRedirect: '/login',
  failureFlash: true
}), (req, res) => {
  req.flash('success', 'Welcome back!');
  res.redirect('/books');
});

router.get('/logout', (req, res, next) => {
  req.logout(function(err) {
    if (err) return next(err);
    req.flash('success', 'You have logged out');
    res.redirect('/login');
  });
});

module.exports = router;
