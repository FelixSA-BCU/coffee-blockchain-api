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

  mineBlock() {
    const index = this.chain.length;
    const timestamp = Date.now();
    const transactions = [...this.pendingTransactions];
    const previousHash = this.chain[this.chain.length - 1].hash;

    const { nonce, hash } = this.proofOfWork(
       index,
       previousHash,
       transactions
    );

    const newBlock = {
      index,
      timestamp,
      transactions,
      previousHash,
      nonce,
      hash
    };

    this.chain.push(newBlock);
    this.pendingTransactions = [];

    return newBlock;
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      const recalculatedHash = this.calculateHash(
        currentBlock.index,
        currentBlock.previousHash,
        currentBlock.transactions,
        currentBlock.nonce
      );

      if (currentBlock.hash !== recalculatedHash) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    
    return true;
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