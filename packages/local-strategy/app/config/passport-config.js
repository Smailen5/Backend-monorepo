const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const DB = require('./db-connection');
const { ObjectId } = require('mongodb');

passport.use(
  'local-login',
  new LocalStrategy(async (username, password, done) => {
    const user = await DB.userCollection.findOne({ username: username });
    if (!user || user.password !== password)
      return done(null, false, {
        message: 'Username o password errati',
      });
    return done(null, user);
  })
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    // Sto passando una stringa "6849c6339fee5db4c52e21bd" non un numero, il warning è un falso positivo
    const user = await DB.userCollection.findOne({ _id: new ObjectId(id) });
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
