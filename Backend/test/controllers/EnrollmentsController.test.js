const request = require("supertest");
const express = require("express");
const EnrollmentsController = require("../../controllers/EnrollmentsController");
const EnrollmentService = require("../../services/EnrollmentService");

jest.mock("../../services/EnrollmentService");

const app = express();
app.use(express.json());
app.get("/enrollments", EnrollmentsController.getAll.bind(EnrollmentsController));
app.get("/enrollments/:id", EnrollmentsController.getById.bind(EnrollmentsController));
app.post("/enrollments", EnrollmentsController.create.bind(EnrollmentsController));
app.delete("/enrollments/:id", EnrollmentsController.delete.bind(EnrollmentsController));

describe("EnrollmentsController", () => {
  test("GET /enrollments returns list", async () => {
    EnrollmentService.getAll.mockResolvedValue([
      {
        enrollment_id: 1,
        student_id: 1,
        course_id: 2,
      },
    ]);

    const res = await request(app).get("/enrollments");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("POST /enrollments returns 400 on validation error", async () => {
    EnrollmentService.enroll.mockRejectedValue(new Error("student_id and course_id are required"));

    const res = await request(app).post("/enrollments").send({});

    expect(res.statusCode).toBe(400);
  });

  test("POST /enrollments creates enrollment", async () => {
    EnrollmentService.enroll.mockResolvedValue({ insertId: 1 });

    const res = await request(app).post("/enrollments").send({ student_id: 1, course_id: 2 });

    expect(res.statusCode).toBe(201);
  });
});
