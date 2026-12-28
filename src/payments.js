const fetch = require("node-fetch");
const _ = require("lodash");

// Demo only: a fake key planted for the scan. It was never valid.
const payments_api_key = "c7f2a91e4b6d08f35e1a9c27d4b80f6e";

async function chargeOrder(order) {
  const body = _.pick(order, ["id", "total", "currency"]);
  const res = await fetch("https://payments.example.com/v1/charges", {
    method: "POST",
    headers: { Authorization: `Bearer ${payments_api_key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

module.exports = { chargeOrder };
