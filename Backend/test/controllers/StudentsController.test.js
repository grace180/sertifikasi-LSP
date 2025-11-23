const request = require("supertest");
const express = require("express");
const StudentsController = require("../../controllers/StudentsController");
const StudentService = require("../../services/StudentService");

jest.mock("../../services/StudentService");

const app = express();
app.use(express.json());
app.get("/students", StudentsController.getAll.bind(StudentsController));
app.get("/students/:id", StudentsController.getById.bind(StudentsController));
app.post("/students", StudentsController.create.bind(StudentsController));
app.put("/students/:id", StudentsController.update.bind(StudentsController));
app.delete("/students/:id", StudentsController.delete.bind(StudentsController));

describe("StudentsController", () => {
  test("GET /students returns list", async () => {
    StudentService.getAll.mockResolvedValue([{ student_id: 1, full_name: "John", email: "john@mail.com" }]);

    const res = await request(app).get("/students");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("POST /students returns 400 when required fields missing", async () => {
    const res = await request(app).post("/students").send({ email: "no-name@mail.com" });

    expect(res.statusCode).toBe(400);
  });

  test("POST /students creates student", async () => {
    StudentService.create.mockResolvedValue(true);

    const res = await request(app).post("/students").send({ full_name: "John Doe", email: "john@mail.com" });

    expect(res.statusCode).toBe(201);
  });
});
