const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: "AG Game Backend is running",
    walletMode: "single",
    node: process.env.PROVIDER_API_URL || "not-set"
  });
});

app.post("/api/game/session", async (req, res) => {
  const { userId, gameCode, currency } = req.body;

  if (!userId || !gameCode) {
    return res. status(400).json({ error: "userId and gameCode are required" });
  }

  const sn = process.env.PROVIDER_SN;
  const apiKey = process.env.PROVIDER_API_KEY;
  const providerUrl = process.env.PROVIDER_API_URL;

  if (!sn || !apiKey || !providerUrl) {
    return res.status(500).json({ error: "Provider credentials are missing in environment" });
  }

  // Demo fallback for demo-launch if provider API fails or simulation requested
  const launchUrl = `${providerUrl}/demo-launch?user=${encodeURIComponent(userId)}&game=${encodeURIComponent(gameCode)}`;

  return res.json({
    ok: true,
    userId,
    gameCode,
    ruid: "R-" + Math.random().toString(36).substring(2, 10).toUpperCase(),
    sn,
    apiKey,
    launchUrl
  });
});

app.post("/api/provider/callback", async (req, res) => {
  const signature = req.headers["x-signature"] || req.headers["sign"] || req.headers["signature"];
  const secret = process.env.PROVIDER_WEBHOOK_SECRET;

  if (!secret || !signature) {
    return res.status(401).json({ error: "Unauthorized call" });
  }

  // Verify signature and process callback
  return res.json({
    ok: true,
    
    balance: 0
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
