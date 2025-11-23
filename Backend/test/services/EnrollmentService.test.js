const EnrollmentService = require('../../services/EnrollmentService');
const EnrollmentRepository = require('../../repositories/EnrollmentRepository');
const StudentRepository = require('../../repositories/StudentRepository');
const CourseRepository = require('../../repositories/CourseRepository');

jest.mock('../../repositories/EnrollmentRepository');
jest.mock('../../repositories/StudentRepository');
jest.mock('../../repositories/CourseRepository');

describe("EnrollmentService", () => {

  afterEach(() => jest.clearAllMocks());

  test("getById returns null when no row found", async () => {
    EnrollmentRepository.findById.mockResolvedValue([[]]);

    const result = await EnrollmentService.getById(1);
    expect(result).toBeNull();
  });

  test("enroll throws error if student not found", async () => {
    StudentRepository.findById.mockResolvedValue([[]]);

    await expect(
      EnrollmentService.enroll({ student_id: 1, course_id: 1 })
    ).rejects.toThrow("Student not found");
  });

  test("enroll prevents duplicate enrollment", async () => {
    StudentRepository.findById.mockResolvedValue([[{ student_id: 1 }]]);
    CourseRepository.findById.mockResolvedValue([[{ course_id: 1 }]]);
    EnrollmentRepository.findByStudentAndCourse.mockResolvedValue([[{}]]);

    await expect(
      EnrollmentService.enroll({ student_id: 1, course_id: 1 })
    ).rejects.toThrow("Student already enrolled to this course");
  });

  test("remove throws error if not found", async () => {
    EnrollmentRepository.findById.mockResolvedValue([[]]);

    await expect(EnrollmentService.remove(99))
      .rejects.toThrow("Enrollment not found");
  });
});
