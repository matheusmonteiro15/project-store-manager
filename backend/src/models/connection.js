const mysql = require('mysql2/promise'); // Biblioteca que permite a interação com bancos de dados MySQL em Node.js de uma maneira assíncrona.

const connection = mysql.createPool({
  host: process.env.MYSQL_HOSTNAME || 'localhost',
  port: process.env.MYSQL_PORT || 3306,
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'password',
  database: 'StoreManager',
});

module.exports = connection;