const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;

passport.use(
  'local-login',
  new LocalStrategy((username, password, done) => {
    if (username === 'gianluca' && password === '123') {
      const user = {
        id: 1,
        username: 'gianluca',
      };
      return done(null, user);
    }
    return done(null, false, {
      message: 'Username o password errati',
    });
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = {
    id: 1,
    username: 'gianluca',
  };
  done(null, user);
});

module.exports = passport;
