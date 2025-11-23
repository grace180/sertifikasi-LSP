const db = require("../controllers/core/Database");

class CourseRepository {
  findAll() {
    return db.query("SELECT * FROM course ORDER BY course_id DESC");
  }

  findById(id) {
    return db.query("SELECT * FROM course WHERE course_id = ?", [id]);
  }

  create(name, desc) {
    return db.query("INSERT INTO course (course_name, course_desc) VALUES (?, ?)", [name, desc]);
  }

  update(id, name, desc) {
    return db.query("UPDATE course SET course_name = ?, course_desc = ? WHERE course_id = ?", [name, desc, id]);
  }

  delete(id) {
    return db.query("DELETE FROM course WHERE course_id = ?", [id]);
  }
}

module.exports = new CourseRepository();
