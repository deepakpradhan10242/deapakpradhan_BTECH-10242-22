const request = require("supertest");
const app = require("../app");

let token;

beforeAll(async () => {
  await request(app)
    .post("/api/auth/register")
    .send({
      name: "User Test",
      email: "user@test.com",
      mobile: "9999999992",
      password: "password123"
    });

  const res = await request(app)
    .post("/api/auth/login")
    .send({
      email: "user@test.com",
      password: "password123"
    });

  token = res.body.token;
});

describe("User API", () => {
  it("should get profile", async () => {
    const res = await request(app)
      .get("/api/user/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe("user@test.com");
  });

  it("should update profile", async () => {
    const res = await request(app)
      .put("/api/user/me")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated Name" });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Updated Name");
  });
});
