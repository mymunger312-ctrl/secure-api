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
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzF4XwyzFoY2wLYIfkn6zzxDGQXbcTZXReYxHOhC_Rov1q0PBomTqyI_KjNYWNJ0qSO/exec";

// ✅ PRODUCTS API
app.get("/products", async (req, res) => {
  try {
    const response = await fetch(APPS_SCRIPT_URL);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ 👉 PASTE YOUR NEW CODE HERE
app.get("/search-data", async (req, res) => {
  try {
    const response = await fetch(process.env.SEARCH_SHEET_URL);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
});

// 🚀 SERVER START
app.listen(3000, () => console.log("Server running"));
