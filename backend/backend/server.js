const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// সার্ভার চালু আছে কি না চেক করার রুট
app.get("/", (req, res) => {
  res.json({ ok: true, message: "AG Game Backend is running" });
});

// গেম সেশন তৈরির উদাহরণ এন্ডপয়েন্ট (ফ্রন্টএন্ড এখান থেকে URL নেবে)
app.post("/api/game/session", async (req, res) => {
  const { userId, gameCode, currency = "BDT" } = req.body;

  if (!userId || !gameCode) {
    return res.status(400).json({ error: "userId and gameCode are required" });
  }

  const apiKey = process.env.PROVIDER_API_KEY;
  const providerUrl = process.env.PROVIDER_API_URL;

  if (!apiKey || !providerUrl) {
    return res.status(500).json({
      error: "Provider API credentials are not configured on server"
    });
  }

  // এখানে আসল গেম প্রোভাইডারের ডকুমেন্টেশন অনুযায়ী fetch() দিয়ে কল করবেন
  return res.json({
    ok: true,
    userId,
    gameCode,
    currency,
    launchUrl: "https://example-provider.com/demo-session"
  });
});

// প্রোভাইডারের Callback / Webhook (ব্যালেন্স চেক, বেট, উইন)
app.post("/api/provider/callback", async (req, res) => {
  const signature = req.headers["x-signature"];
  const secret = process.env.PROVIDER_WEBHOOK_SECRET;

  // প্রোডাকশনে অবশ্যই সিগনেচার যাচাই করবেন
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
