
require("dotenv").config();
process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret";

const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../src/app");

describe("POST /api/events", () => {

  test("should reject request without token", async () => {
    const response = await request(app)
      .post("/api/events")
      .send({});

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Authentication required");
  });

  test("should reject invalid token", async () => {
    const response = await request(app)
      .post("/api/events")
      .set("Authorization", "Bearer invalid-token")
      .send({});

    expect(response.statusCode).toBe(401);
  });

  test("should reject normal user", async () => {
    const token = jwt.sign(
      {
        userId: "11111111-1111-4111-8111-111111111111",
        role: "USER"
      },
      process.env.JWT_SECRET
    );

    const response = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(response.statusCode).toBe(403);
    expect(response.body.message).toBe("Admin access required");
  });

});
