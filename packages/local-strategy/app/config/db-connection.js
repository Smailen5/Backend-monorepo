const { MongoClient } = require('mongodb');
const { EventEmitter } = require('events');
const { DB_CONNECTION } = require('./env');

class DbConnection extends EventEmitter {
  constructor() {
    super();
    this.mongoClient = new MongoClient(`${DB_CONNECTION}`);
  }

  async getConnection() {
    try {
      await this.mongoClient.connect();
      const db = this.mongoClient.db('local-strategy');
      this.emit('dbConnection', { db });
      DbConnection.setInstance(db);
    } catch (err) {
      console.error('Errore di connessione al database');
      throw err;
    }
  }

  static setInstance(db) {
    DbConnection.db = db;
    DbConnection.userCollection = db.collection('user');
  }
}

module.exports = DbConnection;
