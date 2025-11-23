const StudentService = require('../../services/StudentService');
const StudentRepository = require('../../repositories/StudentRepository');
jest.mock('../../repositories/StudentRepository');

describe("StudentService", () => {
  afterEach(() => jest.clearAllMocks());

  test("getAll returns student models", async () => {
    StudentRepository.findAll.mockResolvedValue([
      [
        { student_id: 1, full_name: "John Doe", email: "john@mail.com" }
      ]
    ]);

    const result = await StudentService.getAll();

    expect(result[0]).toEqual({
      student_id: 1,
      full_name: "John Doe",
      email: "john@mail.com"
    });
  });

  test("getById returns null if student not found", async () => {
    StudentRepository.findById.mockResolvedValue([[]]);

    const result = await StudentService.getById(1);

    expect(result).toBeNull();
  });

  test("create calls repository with correct args", async () => {
    await StudentService.create({ full_name: "A", email: "a@mail.com" });
    expect(StudentRepository.create).toHaveBeenCalledWith("A", "a@mail.com");
  });
});
