const EnrollmentService = require('../services/EnrollmentService');

class EnrollmentsController {
  async getAll(req, res) {
    try {
      const rows = await EnrollmentService.getAll();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getById(req, res) {
    try {
      const row = await EnrollmentService.getById(req.params.id);
      if (!row) return res.status(404).json({ error: 'Enrollment not found' });
      res.json(row);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getByStudent(req, res) {
    try {
      const rows = await EnrollmentService.getByStudent(req.params.studentId);
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getByCourse(req, res) {
    try {
      const rows = await EnrollmentService.getByCourse(req.params.courseId);
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async create(req, res) {
    try {
      const created = await EnrollmentService.enroll(req.body);
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      await EnrollmentService.remove(req.params.id);
      res.json({ message: 'Enrollment deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new EnrollmentsController();
