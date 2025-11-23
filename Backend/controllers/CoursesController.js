const CourseService = require('../services/CourseService');

class CoursesController {
  async getAll(req, res) {
    try {
      const courses = await CourseService.getAll();
      res.json(courses);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getById(req, res) {
    try {
      const course = await CourseService.getById(req.params.id);
      if (!course) return res.status(404).json({ error: 'Course not found' });
      res.json(course);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async create(req, res) {
    try {
      const created = await CourseService.create(req.body);
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async update(req, res) {
    try {
      await CourseService.update(req.params.id, req.body);
      res.json({ message: 'Course updated' });
    } catch (err) {
      if (err.message === 'Course not found') return res.status(404).json({ error: err.message });
      res.status(400).json({ error: err.message });
    }
  }

  async delete(req, res) {
    try {
      await CourseService.delete(req.params.id);
      res.json({ message: 'Course deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new CoursesController();
