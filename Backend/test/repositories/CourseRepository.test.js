jest.mock("../../controllers/core/Database");
const db = require("../../controllers/core/Database");
const CourseRepository = require("../../repositories/CourseRepository");

beforeEach(() => {
  jest.clearAllMocks();
});

describe("CourseRepository", () => {
  test("findAll() should call correct query", async () => {
    db.query.mockResolvedValue([]);

    await CourseRepository.findAll();

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM course ORDER BY course_id DESC"
    );
  });

  test("findById() should call query with ID", async () => {
    db.query.mockResolvedValue([]);

    await CourseRepository.findById(1);

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM course WHERE course_id = ?",
      [1]
    );
  });

  test("create() should call INSERT query", async () => {
    db.query.mockResolvedValue({ insertId: 1 });

    await CourseRepository.create("Math", "Basic Math");

    expect(db.query).toHaveBeenCalledWith(
      "INSERT INTO course (course_name, course_desc) VALUES (?, ?)",
      ["Math", "Basic Math"]
    );
  });

  test("update() should call UPDATE query", async () => {
    db.query.mockResolvedValue(true);

    await CourseRepository.update(1, "Updated", "Updated Desc");

    expect(db.query).toHaveBeenCalledWith(
      "UPDATE course SET course_name = ?, course_desc = ? WHERE course_id = ?",
      ["Updated", "Updated Desc", 1]
    );
  });

  test("delete() should call DELETE query", async () => {
    db.query.mockResolvedValue(true);

    await CourseRepository.delete(1);

    expect(db.query).toHaveBeenCalledWith(
      "DELETE FROM course WHERE course_id = ?",
      [1]
    );
  });
});
