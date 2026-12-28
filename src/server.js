const express = require("express");

const { chargeOrder } = require("./payments");

const app = express();
app.use(express.json());

const orders = new Map();

app.get("/orders/:id", (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: "not found" });
  res.json(order);
});

app.post("/orders", (req, res) => {
  const id = String(orders.size + 1);
  orders.set(id, { id, items: req.body.items || [], status: "new" });
  res.status(201).json({ id });
});

app.post("/orders/:id/pay", async (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: "not found" });
  res.json(await chargeOrder(order));
});

app.listen(process.env.PORT || 3000);
