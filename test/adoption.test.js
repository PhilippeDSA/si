const request = require("supertest");
const app = require("../app");

describe("Adoption API", () => {

  // GET
  it("GET /adoption debería devolver 200", async () => {
    const res = await request(app).get("/adoption");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  // POST OK
  it("POST /adoption debería crear una adopción", async () => {
    const res = await request(app)
      .post("/adoption")
      .send({ name: "Firulais" });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.name).toBe("Firulais");
  });

  // POST ERROR
  it("POST /adoption debería fallar sin name", async () => {
    const res = await request(app)
      .post("/adoption")
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

});
// GET by ID OK
it("GET /adoption/:id debería devolver una adopción", async () => {
  const res = await request(app).get("/adoption/1");

  expect(res.statusCode).toBe(200);
  expect(res.body.name).toBe("Firulais");
});

// GET by ID NOT FOUND
it("GET /adoption/:id debería devolver 404 si no existe", async () => {
  const res = await request(app).get("/adoption/999");

  expect(res.statusCode).toBe(404);
});

// DELETE
it("DELETE /adoption/:id debería eliminar", async () => {
  const res = await request(app).delete("/adoption/1");

  expect(res.statusCode).toBe(200);
});