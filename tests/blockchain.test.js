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

describe("Blockchain initialization", () => {
  it("should create a blockchain with a genesis block and empty pending transactions", () => {
    const blockchain = new Blockchain();

    expect(blockchain.chain).toHaveLength(1);
    expect(blockchain.pendingTransactions).toEqual([]);

    const genesisBlock = blockchain.chain[0];

    expect(genesisBlock.index).toBe(0);
    expect(genesisBlock.transactions).toEqual([]);
    expect(genesisBlock.previousHash).toBe("0");
    expect(genesisBlock.nonce).toBe(0);
    expect(genesisBlock.hash).toBeDefined();
  });
});

describe("Transactions", () => {
  it("should add a transaction to pending transactions", () => {
    const blockchain = new Blockchain();

    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-001",
      weightKg: 100
    };

    blockchain.addTransaction(transaction);

    expect(blockchain.pendingTransactions).toHaveLength(1);
    expect(blockchain.pendingTransactions[0]).toEqual(transaction);
  });
});

describe("Block mining", () => {
  it("should mine pending transactions into a new block", () => {
    const blockchain = new Blockchain();

    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-001",
      weightKg: 100
    };

    blockchain.addTransaction(transaction);

    const minedBlock = blockchain.mineBlock();

    expect(blockchain.chain).toHaveLength(2);
    expect(minedBlock.index).toBe(1);
    expect(minedBlock.transactions).toEqual([transaction]);
    expect(minedBlock.previousHash).toBe(blockchain.chain[0].hash);
    expect(minedBlock.hash.startsWith("0".repeat(blockchain.difficulty))).toBe(true);
    expect(blockchain.pendingTransactions).toEqual([]);
  });
});

describe("Chain validation", () => {
  it("should return true for a valid blockchain", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-001",
      weightKg: 100
    });

    blockchain.mineBlock();

    expect(blockchain.isChainValid()).toBe(true);
  });

  it("should return false if a block has been tampered with", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-001",
      weightKg: 100
    });

    blockchain.mineBlock();

    blockchain.chain[1].transactions[0].weightKg = 9999;

    expect(blockchain.isChainValid()).toBe(false);
  });

  it("should return false if the previous hash link has been tampered with", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "BATCH-004",
      weightKg: 80
    });

    blockchain.mineBlock();

    blockchain.chain[1].previousHash = "tampered-hash";

    expect(blockchain.isChainValid()).toBe(false);
  });
});