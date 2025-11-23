const EnrollmentRepository = require('../repositories/EnrollmentRepository');
const StudentRepository = require('../repositories/StudentRepository');
const CourseRepository = require('../repositories/CourseRepository');
const Enrollment = require('../models/Enrollment');

class EnrollmentService {
    async getAll() {
    const [rows] = await EnrollmentRepository.findAll();
    return rows; // return full join result including names
}
    async getById(id) {
        const [rows] = await EnrollmentRepository.findById(id);
        if (rows.length === 0) return null;

        const e = rows[0];
        return new Enrollment(
            e.enrollment_id,
            e.student_id,
            e.course_id,
            e.enrollment_date
        );
    }

    async getByStudent(studentId) {
        const [rows] = await EnrollmentRepository.findByStudent(studentId);
        return rows; // tidak perlu model
    }

    async getByCourse(courseId) {
        const [rows] = await EnrollmentRepository.findByCourse(courseId);
        return rows;
    }

    async enroll(data) {
        const { student_id, course_id } = data;

        if (!student_id || !course_id) {
            throw new Error("student_id and course_id are required");
        }

        // cek student
        const [student] = await StudentRepository.findById(student_id);
        if (student.length === 0) {
            throw new Error("Student not found");
        }

        // cek course
        const [course] = await CourseRepository.findById(course_id);
        if (course.length === 0) {
            throw new Error("Course not found");
        }

        // cek duplicate enrollment
        const [exists] = await EnrollmentRepository.findByStudentAndCourse(student_id, course_id);
        if (exists.length > 0) {
            throw new Error("Student already enrolled to this course");
        }

        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];

        return EnrollmentRepository.create(student_id, course_id, formattedDate);
    }

    async remove(id) {
        const [rows] = await EnrollmentRepository.findById(id);

        if (rows.length === 0) {
            throw new Error("Enrollment not found");
        }

        return EnrollmentRepository.delete(id);
    }
}

module.exports = new EnrollmentService();
