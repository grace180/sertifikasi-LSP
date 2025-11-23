jest.mock("../../controllers/core/Database");
const db = require("../../controllers/core/Database");
const EnrollmentRepository = require("../../repositories/EnrollmentRepository");

beforeEach(() => {
  jest.clearAllMocks();
});

describe("EnrollmentRepository", () => {

  test("findAll() should run complex JOIN query", async () => {
    db.query.mockResolvedValue([]);

    await EnrollmentRepository.findAll();

    expect(db.query).toHaveBeenCalled();
  });

  test("findById() should use ID filter", async () => {
    db.query.mockResolvedValue([]);

    await EnrollmentRepository.findById(5);

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM enrollments WHERE enrollment_id = ?",
      [5]
    );
  });

  test("findByStudent() should filter by student_id", async () => {
    db.query.mockResolvedValue([]);

    await EnrollmentRepository.findByStudent(10);

    expect(db.query).toHaveBeenCalled();
    expect(db.query.mock.calls[0][1]).toEqual([10]);
  });

  test("findByCourse() should filter by course_id", async () => {
    db.query.mockResolvedValue([]);

    await EnrollmentRepository.findByCourse(3);

    expect(db.query).toHaveBeenCalled();
    expect(db.query.mock.calls[0][1]).toEqual([3]);
  });

  test("create() should insert enrollment", async () => {
    db.query.mockResolvedValue({ insertId: 1 });

    await EnrollmentRepository.create(1, 2, "2024-01-01");

    expect(db.query).toHaveBeenCalledWith(
      "INSERT INTO enrollments (student_id, course_id, enrollment_date) VALUES (?, ?, ?)",
      [1, 2, "2024-01-01"]
    );
  });

  test("delete() should delete enrollment", async () => {
    db.query.mockResolvedValue(true);

    await EnrollmentRepository.delete(99);

    expect(db.query).toHaveBeenCalledWith(
      "DELETE FROM enrollments WHERE enrollment_id = ?",
      [99]
    );
  });

  test("findByStudentAndCourse() should filter by both IDs", async () => {
    db.query.mockResolvedValue([]);

    await EnrollmentRepository.findByStudentAndCourse(1, 2);

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM enrollments WHERE student_id = ? AND course_id = ?",
      [1, 2]
    );
  });
});
