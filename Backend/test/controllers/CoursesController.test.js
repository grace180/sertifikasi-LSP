const request = require("supertest");
const express = require("express");
const CoursesController = require("../../controllers/CoursesController");
const CourseService = require("../../services/CourseService");

jest.mock("../../services/CourseService");

const app = express();
app.use(express.json());

app.get("/courses", CoursesController.getAll.bind(CoursesController));
app.get("/courses/:id", CoursesController.getById.bind(CoursesController));
app.post("/courses", CoursesController.create.bind(CoursesController));
app.put("/courses/:id", CoursesController.update.bind(CoursesController));
app.delete("/courses/:id", CoursesController.delete.bind(CoursesController));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("CoursesController", () => {

  test("GET /courses returns list", async () => {
    CourseService.getAll.mockResolvedValue([
      { course_id: 1, course_name: "Math", course_desc: "Basic Math" }
    ]);

    const res = await request(app).get("/courses");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("GET /courses/:id returns a course", async () => {
    CourseService.getById.mockResolvedValue({
      course_id: 1,
      course_name: "Math",
      course_desc: "Basic Math"
    });

    const res = await request(app).get("/courses/1");

    expect(res.statusCode).toBe(200);
    expect(res.body.course_name).toBe("Math");
  });

  test("POST /courses creates course", async () => {
    CourseService.create.mockResolvedValue({ insertId: 1 });

    const res = await request(app)
      .post("/courses")
      .send({ course_name: "New Course", course_desc: "Desc" });

    expect(res.statusCode).toBe(201);
  });

  test("PUT /courses/:id updates a course", async () => {
    CourseService.update.mockResolvedValue(true);

    const res = await request(app)
      .put("/courses/1")
      .send({ course_name: "Updated", course_desc: "Updated Desc" });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Course updated");
  });

  test("DELETE /courses/:id deletes a course", async () => {
    CourseService.delete.mockResolvedValue(true);

    const res = await request(app).delete("/courses/1");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Course deleted");
  });
});
