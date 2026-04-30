const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Import routes
const courseRoutes = require('./routes/courses');
const authRoutes = require('./routes/auth');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Session configuration
app.use(session({
  secret: 'your-secret-key-here',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  }
}));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/authDB')
  .then(() => { console.log('Connected to MongoDB'); })
  .catch(() => { console.error('Could not connect to MongoDB'); });

// Make user session available to all views
app.use((req, res, next) => {
  res.locals.username = req.session.username || null;
  res.locals.userId = req.session.userId || null;
  next();
});

// Home route
app.get('/', (req, res) => {
  res.redirect('/courses');
});

// Use routes
app.use('/', courseRoutes);
app.use('/', authRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}!`);
});