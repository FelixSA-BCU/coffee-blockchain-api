import crypto from "crypto";

export class Blockchain {
  constructor() {
    this.difficulty = process.env.NODE_ENV === "test" ? 1 : 3;
    this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

  createGenesisBlock() {
    const index = 0;
    const timestamp = Date.now();
    const transactions = [];
    const previousHash = "0";
    const nonce = 0;

    const hash = this.calculateHash(
      index,
      previousHash,
      transactions,
      nonce
    );

    return {
      index,
      timestamp,
      transactions,
      previousHash,
      nonce,
      hash
    };
  }

  calculateHash(index, previousHash, transactions, nonce) {
    const data =
      index +
      previousHash +
      JSON.stringify(transactions) +
      nonce;

    return crypto
      .createHash("sha256")
      .update(data)
      .digest("hex");
  }

  addTransaction(transaction) {
    this.pendingTransactions.push(transaction);
  }

  proofOfWork(index, previousHash, transactions) {
    let nonce = 0;

    let hash = this.calculateHash(
      index,
      previousHash,
      transactions,
      nonce
    );

    const target = "0".repeat(this.difficulty);

    while (!hash.startsWith(target)) {
      nonce++;

      hash = this.calculateHash(
        index,
        previousHash,
        transactions,
        nonce
      );
    }

    return {
      nonce,
      hash
    };
  }
}