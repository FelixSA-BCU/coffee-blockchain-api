import { describe, it, expect } from "vitest";
import { Blockchain } from "../src/blockchain/Blockchain.js";

describe("Blockchain hashing", () => {
  it("should generate the same SHA-256 hash for the same block data", () => {
    const blockchain = new Blockchain();

    const hash1 = blockchain.calculateHash(
      1,
      "previousHash",
      [],
      0
    );

    const hash2 = blockchain.calculateHash(
      1,
      "previousHash",
      [],
      0
    );

    expect(hash1).toBe(hash2);
    expect(hash1).toHaveLength(64);
  });
});
describe("Proof of Work", () => {
  it("should find a hash that starts with the required number of zeros", () => {
    const blockchain = new Blockchain();

    const index = 1;
    const previousHash = "previousHash";
    const transactions = [
      {
        sender: "Coffee Farm",
        recipient: "Roastery",
        batchId: "BATCH-001",
        weightKg: 100
      }
    ];

    const result = blockchain.proofOfWork(
      index,
      previousHash,
      transactions
    );

    expect(result.hash.startsWith("0".repeat(blockchain.difficulty))).toBe(true);
    expect(result.nonce).toBeGreaterThanOrEqual(0);
  });
});