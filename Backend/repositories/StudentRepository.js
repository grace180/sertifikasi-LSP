const db = require("../controllers/core/Database");

class StudentRepository {
  findAll() {
    return db.query("SELECT * FROM students");
  }

  findById(id) {
    return db.query("SELECT * FROM students WHERE student_id = ?", [id]);
  }

  create(name, email) {
    return db.query("INSERT INTO students (full_name, email) VALUES (?, ?)", [name, email]);
  }

  update(id, name, email) {
    return db.query("UPDATE students SET full_name = ?, email = ? WHERE student_id = ?", [name, email, id]);
  }

  delete(id) {
    return db.query("DELETE FROM students WHERE student_id = ?", [id]);
  }
}

module.exports = new StudentRepository();
