const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");

// Add new transaction
router.post("/", async (req, res) => {
  try {
    const { description, amount, filter } = req.body;

    const newTrans = new Transaction({ description, amount, filter });
    await newTrans.save();

    res.json({ message: "Transaction saved", transaction: newTrans });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
