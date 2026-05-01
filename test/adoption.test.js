const request = require("supertest");
const app = require("../app");

describe("Adoption API", () => {

  it("GET /adoption debería devolver 200", async () => {
    const res = await request(app).get("/adoption");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  it("POST /adoption debería crear una adopción", async () => {
    const res = await request(app)
      .post("/adoption")
      .send({ name: "Firulais" });

    expect(res.statusCode).toBe(201);
  });

  it("POST /adoption debería fallar sin name", async () => {
    const res = await request(app)
      .post("/adoption")
      .send({});

    expect(res.statusCode).toBe(400);
  });

  it("GET /adoption/:id debería devolver 200 o 404", async () => {
    const res = await request(app).get("/adoption/1");

    expect([200, 404]).toContain(res.statusCode);
  });

  it("DELETE /adoption/:id debería responder", async () => {
    const res = await request(app).delete("/adoption/1");

    expect([200, 404]).toContain(res.statusCode);
  });

});