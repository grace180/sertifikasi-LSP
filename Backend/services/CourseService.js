const CourseRepository = require('../repositories/CourseRepository');
const Course = require('../models/Course');

class CourseService {
    async getAll() {
        const [rows] = await CourseRepository.findAll();
        return rows.map(r => new Course(
            r.course_id,
            r.course_name,
            r.course_desc    // FIXED: sebelumnya salah pakai r.description
        ));
    }

    async getById(id) {
        const [rows] = await CourseRepository.findById(id);
        if (rows.length === 0) return null;

        const c = rows[0];
        return new Course(
            c.course_id,
            c.course_name,
            c.course_desc   // FIXED
        );
    }

    async create(data) {
        if (!data.course_name || !data.course_desc) {
            throw new Error("course_name and course_desc are required");
        }

        return CourseRepository.create(
            data.course_name,
            data.course_desc
        );
    }

    async update(id, data) {
        const [rows] = await CourseRepository.findById(id);
        if (rows.length === 0) throw new Error("Course not found");

        return CourseRepository.update(
            id,
            data.course_name,
            data.course_desc
        );
    }

    async delete(id) {
        const [rows] = await CourseRepository.findById(id);
        if (rows.length === 0) throw new Error("Course not found");

        return CourseRepository.delete(id);
    }
}

module.exports = new CourseService();
