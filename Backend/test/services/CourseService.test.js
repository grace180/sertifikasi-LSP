const CourseService = require('../../services/CourseService');
const CourseRepository = require('../../repositories/CourseRepository');
jest.mock('../../repositories/CourseRepository');

describe("CourseService", () => {
  afterEach(() => jest.clearAllMocks());

  test("getAll returns mapped course models", async () => {
    CourseRepository.findAll.mockResolvedValue([
      [
        { course_id: 1, course_name: "Math", course_desc: "Basic Math" }
      ]
    ]);

    const result = await CourseService.getAll();

    expect(result[0]).toEqual({
      course_id: 1,
      course_name: "Math",
      course_desc: "Basic Math"
    });
  });

  test("getById returns null when not found", async () => {
    CourseRepository.findById.mockResolvedValue([[]]);

    const result = await CourseService.getById(999);
    expect(result).toBe(null);
  });

  test("create should validate required fields", async () => {
    await expect(CourseService.create({}))
      .rejects
      .toThrow("course_name and course_desc are required");
  });

  test("update throws when not found", async () => {
    CourseRepository.findById.mockResolvedValue([[]]);

    await expect(
      CourseService.update(10, {})
    ).rejects.toThrow("Course not found");
  });
});
