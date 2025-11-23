const StudentService = require('../services/StudentService');

class StudentsController {

    async getAll(req, res) {
        try {
            const students = await StudentService.getAll();
            res.json(students);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async getById(req, res) {
        try {
            const student = await StudentService.getById(req.params.id);
            if (!student) return res.status(404).json({ error: "Student not found" });
            res.json(student);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async create(req, res) {
        try {
            const { full_name, email } = req.body;

            if (!full_name || !email) {
                return res.status(400).json({ error: "full_name and email are required" });
            }

            await StudentService.create({ full_name, email });
            res.status(201).json({ message: "Student created" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async update(req, res) {
        try {
            await StudentService.update(req.params.id, req.body);
            res.json({ message: "Student updated" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async delete(req, res) {
        try {
            await StudentService.delete(req.params.id);
            res.json({ message: "Student deleted" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = new StudentsController();
