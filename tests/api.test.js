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

  it("POST /transactions should add a new transaction", async () => {
    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-002",
      weightKg: 75
    };

    const response = await request(app)
      .post("/transactions")
      .send(transaction)
      .expect(201);

    expect(response.body.message).toBe("Transaction added successfully");
    expect(response.body.transaction).toEqual(transaction);
  });

  it("POST /transactions should reject a transaction with missing fields", async () => {
    const invalidTransaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      weightKg: 75
    };

    const response = await request(app)
      .post("/transactions")
      .send(invalidTransaction)
      .expect(400);

    expect(response.body.error).toBe(
      "Missing required transaction fields"
    );
  });
});