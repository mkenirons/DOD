require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const app = express();

app.set('view engine', 'ejs');

console.log('Google Client ID:', process.env.GOOGLE_CLIENT_ID);
console.log('Callback URL:', process.env.CALLBACK_URL);

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
}, function(accessToken, refreshToken, profile, cb) {
  console.log('Google profile received:', profile.displayName);
  return cb(null, profile);
}));

passport.serializeUser((user, done) => {
  console.log('Serializing user');
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  console.log('Deserializing user');
  done(null, obj);
});

app.use(session({
  secret: process.env.SESSION_SECRET || 'change-this-secret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
  console.log('GET / - user:', req.user ? req.user.displayName : 'not authenticated');
  res.render('index', { user: req.user });
});

app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
  (req, res, next) => {
    console.log('Callback route hit, code:', req.query.code);
    next();
  },
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    console.log('Authenticated! User:', req.user.displayName);
    res.redirect('/profile');
  }
);

app.get('/profile', ensureAuthenticated, (req, res) => {
  console.log('GET /profile - user:', req.user.displayName);
  res.render('profile', { user: req.user });
});

app.get('/logout', (req, res, next) => {
  console.log('Logging out');
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    console.log('User is authenticated');
    return next();
  }
  console.log('User not authenticated, redirecting to /');
  res.redirect('/');
}

// 404 handler
app.use((req, res) => {
  console.log('404: ' + req.method + ' ' + req.url);
  res.status(404).send('Page not found: ' + req.url);
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).send('Error: ' + err.message);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`App listening on http://localhost:${port}`));
