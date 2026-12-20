const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "AG Game Backend is running",
    walletMode: "single",
    node: process.env.PROVIDER_API_URL || "not-set"
  });
});

app.post("/api/game/session", async (req, res) => {
  const { userId, gameCode, currency = "BDT" } = req.body;

  if (!userId || !gameCode) {
    return res.status(400).json({ error: "userId and gameCode are required" });
  }

  const sn = process.env.PROVIDER_SN;
  const apiKey = process.env.PROVIDER_API_KEY;
  const providerUrl = process.env.PROVIDER_API_URL;

  if (!sn || !apiKey || !providerUrl) {
    return res.status(500).json({
      error: "Provider credentials are missing in environment variables"
    });
  }

  return res.json({
    ok: true,
    sn,
    userId,
    gameCode,
    currency,
    launchUrl: `${providerUrl}/demo-launch?user=${encodeURIComponent(userId)}&game=${encodeURIComponent(gameCode)}`
  });
});

app.post("/api/provider/callback", async (req, res) => {
  const signature =
    req.headers["x-signature"] ||
    req.headers["sign"] ||
    req.headers["signature"];
  const secret = process.env.PROVIDER_WEBHOOK_SECRET;

  if (!secret || !signature) {
    return res.status(401).json({ error: "Unauthorized callback" });
  }

  return res.json({
    
    ok: true,
    balance: 0
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const crypto = require('crypto');

app.get('/api/launch-game', (req, res) => {
    const { username, gameCode } = req.query;
    const merchantCode = 'bc51d20d6bbb42ea92500f93e4044bdd';
    const secretKey = 'a78cffa3dcca45998c7190b3ef2c5636';—
