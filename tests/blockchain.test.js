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