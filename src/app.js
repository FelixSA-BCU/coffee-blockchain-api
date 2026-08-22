import express from "express";
import { Blockchain } from "./blockchain/Blockchain.js";

const app = express();
const blockchain = new Blockchain();

app.use(express.json());

app.get("/blockchain", (req, res) => {
  res.status(200).json({
    chain: blockchain.chain,
    pendingTransactions: blockchain.pendingTransactions
  });
});

app.post("/transactions", (req, res) => {
  const transaction = req.body;

  blockchain.addTransaction(transaction);

  res.status(201).json({
    message: "Transaction added successfully",
    transaction
  });
});

export default app;