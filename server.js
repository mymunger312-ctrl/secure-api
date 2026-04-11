const express = require("express");
const fetch = require("node-fetch");
const rateLimit = require("express-rate-limit");

const app = express();

// 🔒 Rate limit (protects from spam)
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60
});
app.use(limiter);

// 🔐 Your Apps Script URL
const APPS_SCRIPT_URL = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";

app.get("/products", async (req, res) => {
  try {
    const response = await fetch(APPS_SCRIPT_URL);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3000, () => console.log("Server running"));
