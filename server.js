const express = require("express");
const fetch = require("node-fetch");

const app = express();

// 🔥 permite upload raw (imagini)
app.use(express.raw({ type: "*/*", limit: "5mb" }));

// 🟢 endpoint pentru ESP32
app.post("/upload", async (req, res) => {
  try {
    console.log("Image received from ESP32");

    const response = await fetch("https://ws-server-5pkk.onrender.com/upload-esp", {
      method: "POST",
      body: req.body,
      headers: {
        "Content-Type": "application/octet-stream"
      }
    });

    console.log("Forwarded to Render");

    res.send("OK");
  } catch (err) {
    console.error("Error:", err);
    res.status(500).send("Error");
  }
});

// 🟢 test endpoint
app.get("/", (req, res) => {
  res.send("Proxy works");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`);
});