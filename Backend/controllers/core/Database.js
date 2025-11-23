const mysql = require('mysql2');

class Database {
  constructor() {
    this.pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '12345',
      database: 'student_course_db',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    }).promise();
  }

  query(sql, params = []) {
    return this.pool.query(sql, params);
  }
}

module.exports = new Database();
