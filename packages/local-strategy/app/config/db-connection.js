const { MongoClient } = require('mongodb');
const { EventEmitter } = require('events');
const { DB_CONNECTION } = require('./env')

class DbConnection extends EventEmitter {
  mongoClient = new MongoClient(`${DB_CONNECTION}`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  getConnection() {
    this.mongoClient.connect((err, mongodb) => {
      if (err) throw err;
      this.emit('dbConnection', {
        db: this.mongoClient.db('passport'),
      });
      DbConnection.setInstance(mongodb);
    });
  }

  static setInstance(mongodb) {
    DbConnection.db = mongodb.db('passport');
    DbConnection.userCollection = DbConnection.db.collection('user');
  }
}

module.exports = DbConnection;
