jest.mock("../../controllers/core/Database");
const db = require("../../controllers/core/Database");
const StudentRepository = require("../../repositories/StudentRepository");

beforeEach(() => {
  jest.clearAllMocks();
});

describe("StudentRepository", () => {

  test("findAll() should query all students", async () => {
    db.query.mockResolvedValue([]);

    await StudentRepository.findAll();

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM students"
    );
  });

  test("findById() should filter by ID", async () => {
    db.query.mockResolvedValue([]);

    await StudentRepository.findById(3);

    expect(db.query).toHaveBeenCalledWith(
      "SELECT * FROM students WHERE student_id = ?",
      [3]
    );
  });

  test("create() should insert student", async () => {
    db.query.mockResolvedValue({ insertId: 10 });

    await StudentRepository.create("Anugrah", "anu@example.com");

    expect(db.query).toHaveBeenCalledWith(
      "INSERT INTO students (full_name, email) VALUES (?, ?)",
      ["Anugrah", "anu@example.com"]
    );
  });

  test("update() should update student data", async () => {
    db.query.mockResolvedValue(true);

    await StudentRepository.update(1, "New Name", "new@mail.com");

    expect(db.query).toHaveBeenCalledWith(
      "UPDATE students SET full_name = ?, email = ? WHERE student_id = ?",
      ["New Name", "new@mail.com", 1]
    );
  });

  test("delete() should delete a student by ID", async () => {
    db.query.mockResolvedValue(true);

    await StudentRepository.delete(8);

    expect(db.query).toHaveBeenCalledWith(
      "DELETE FROM students WHERE student_id = ?",
      [8]
    );
  });
});
