const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const DB = require('./db-connection');
const { ObjectId } = require('mongodb');
const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REDIRECT_URI,
} = require('./env');

passport.use(
  new GoogleStrategy(
    {
      clientID: `${GOOGLE_CLIENT_ID}`,
      clientSecret: `${GOOGLE_CLIENT_SECRET}`,
      callbackURL: `${GOOGLE_REDIRECT_URI}`,
      responseType: 'code',
    },
    () => {
      console.log('Google strategy called');
    }
  )
);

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
