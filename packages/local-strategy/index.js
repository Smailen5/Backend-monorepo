const express = require('express');
const session = require('express-session');
const passport = require('passport');
const DbConnection = require('./app/config/db-connection');
const { CHIAVE_SEGRETA } = require('./app/config/env');
const checkUserLogin = require('./app/middleware/check-user-login');
const flash = require('connect-flash');

const app = express();
const port = process.env.PORT || 3000;
const conn = new DbConnection();

/* Router */
const loginRouter = require('./app/routes/login');
const userRouter = require('./app/routes/user');

conn.on('dbConnection', (conn) => {
  app.listen(port, () => console.log(`Server in ascolto sulla porta ${port}`));
});
conn.getConnection();

app.set('views', './app/views');
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(flash());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: `${CHIAVE_SEGRETA}`,
    saveUninitialized: false,
    resave: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(loginRouter);
app.use('/user', checkUserLogin(), userRouter);
