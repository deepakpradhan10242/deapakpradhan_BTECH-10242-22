const request = require("supertest");
const app = require("../app");

let token;
let taskId;

beforeAll(async () => {
  
  await request(app)
    .post("/api/auth/register")
    .send({
      name: "Task User",
      email: "task@test.com",
      mobile: "9999999991",
      password: "password123"
    });

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: "task@test.com",
      password: "password123"
    });

  token = res.body.token;
});

describe("Task API", () => {
  it("should create a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Task",
        description: "Task description",
        dueDate: "2030-01-01"
      });

    taskId = res.body._id;
    expect(res.statusCode).toBe(201);
  });

  it("should get tasks for user", async () => {
    const res = await request(app)
      .get("/api/tasks")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("should update task status", async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "completed" });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("completed");
  });

  it("should delete task", async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });
});
