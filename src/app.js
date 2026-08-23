import express from "express";
import { Blockchain } from "./blockchain/Blockchain.js";
import { validateTransaction } from "./middleware/validateTransaction.js";

const app = express();
const blockchain = new Blockchain();

app.use(express.json());

app.get("/blockchain", (req, res) => {
  res.status(200).json({
    chain: blockchain.chain,
    pendingTransactions: blockchain.pendingTransactions
  });
});

app.post("/transactions", validateTransaction, (req, res) => {
  const transaction = req.body;

  blockchain.addTransaction(transaction);

  res.status(201).json({
    message: "Transaction added successfully",
    transaction
  });
});

app.post("/mine", (req, res) => {
  const block = blockchain.mineBlock();

  res.status(201).json({
    message: "Block mined successfully",
    block
  });
});

export default app;