import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("Blockchain API", () => {
  it("GET /blockchain should return the blockchain", async () => {
    const response = await request(app)
      .get("/blockchain")
      .expect(200);

    expect(response.body).toHaveProperty("chain");
    expect(response.body).toHaveProperty("pendingTransactions");
    expect(response.body.chain).toHaveLength(1);
  });
});