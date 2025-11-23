const db = require("../controllers/core/Database");

class EnrollmentRepository {
  findAll() {
    // join students + course for readable list
    const sql = `
      SELECT e.enrollment_id, e.enrollment_date,
             s.student_id, s.full_name AS student_name, s.email,
             c.course_id, c.course_name
      FROM enrollments e
      JOIN students s ON e.student_id = s.student_id
      JOIN course c ON e.course_id = c.course_id
      ORDER BY e.enrollment_date DESC
    `;
    return db.query(sql);
  }

  findById(id) {
    return db.query("SELECT * FROM enrollments WHERE enrollment_id = ?", [id]);
  }

  findByStudent(student_id) {
    const sql = `
      SELECT c.course_id, c.course_name, c.course_desc, e.enrollment_date, e.enrollment_id
      FROM enrollments e
      JOIN course c ON e.course_id = c.course_id
      WHERE e.student_id = ?
      ORDER BY e.enrollment_date DESC
    `;
    return db.query(sql, [student_id]);
  }

  findByCourse(course_id) {
    const sql = `
      SELECT s.student_id, s.full_name, s.email, e.enrollment_date, e.enrollment_id
      FROM enrollments e
      JOIN students s ON e.student_id = s.student_id
      WHERE e.course_id = ?
      ORDER BY e.enrollment_date DESC
    `;
    return db.query(sql, [course_id]);
  }

  create(student_id, course_id, enrollment_date) {
    return db.query("INSERT INTO enrollments (student_id, course_id, enrollment_date) VALUES (?, ?, ?)", [student_id, course_id, enrollment_date]);
  }

  delete(id) {
    return db.query("DELETE FROM enrollments WHERE enrollment_id = ?", [id]);
  }

  findByStudentAndCourse(student_id, course_id) {
    return db.query("SELECT * FROM enrollments WHERE student_id = ? AND course_id = ?", [student_id, course_id]);
  }
}

module.exports = new EnrollmentRepository();
