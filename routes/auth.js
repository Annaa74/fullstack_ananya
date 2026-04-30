const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Register - Show form
router.get('/register', (req, res) => {
  res.render('register', { error: null });
});

// Register - Handle form submission
router.post('/register', async (req, res) => {
  const { username, email, password, gender, number } = req.body;
  try {
    const user = new User({ 
      username, 
      email, 
      password, 
      gender, 
      number,
      coursesEnrolled: []
    });
    await user.save();
    req.session.userId = user._id;
    req.session.username = user.username;
    return res.redirect('/courses');
  } catch (err) {
    console.error(err);
    return res.render('register', { error: 'Registration failed. Please try again.' });
  }
});

// Login - Show form
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Login - Handle form submission
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.render('login', { error: 'Invalid email or password.' });
    }
    req.session.userId = user._id;
    req.session.username = user.username;
    return res.redirect('/courses');
  } catch (err) {
    console.error(err);
    return res.render('login', { error: 'Login failed. Please try again.' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
    }
    res.redirect('/');
  });
});

module.exports = router;