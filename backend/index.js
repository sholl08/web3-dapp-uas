const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// API transaksi (dummy)
app.get("/transactions", (req, res) => {
  const transactions = [
    {
      id: 1,
      from: "0x1234abcd...",
      to: "0xabcd5678...",
      amount: "0.5 ETH",
      date: "2026-01-26",
    },
    {
      id: 2,
      from: "0x9876dcba...",
      to: "0x11112222...",
      amount: "1.2 ETH",
      date: "2026-01-27"
    },
  ];

  res.json(transactions);
});

app.listen(PORT, () => {
  console.log(`Server backend jalan di http://localhost:${PORT}/transactions`);
});
