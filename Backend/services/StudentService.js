const StudentRepository = require('../repositories/StudentRepository');
const Student = require('../models/Student');

class StudentService {
    async getAll() {
        const [rows] = await StudentRepository.findAll();
        return rows.map(r => new Student(r.student_id, r.full_name, r.email));
    }

    async getById(id) {
        const [rows] = await StudentRepository.findById(id);
        if (rows.length === 0) return null;

        const s = rows[0];
        return new Student(s.student_id, s.full_name, s.email);
    }

    create(data) {
        return StudentRepository.create(data.full_name, data.email);
    }

    update(id, data) {
        return StudentRepository.update(id, data.full_name, data.email);
    }

    delete(id) {
        return StudentRepository.delete(id);
    }
}

module.exports = new StudentService();
