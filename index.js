import express from "express";
import cors from "cors";
import fetch from "node-fetch"; // or global fetch if using Node 18+

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycby12ymEF1qwhwesOfzbmD5k3VUeolwnoRWxLL6jQkEuarjli7Mtlf9QGUnSu0uyIqZj/exec";

app.post("/api/waitlist", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email required" });

  try {
    // Send to Google Sheet
    const response = await fetch(`${WEB_APP_URL}?email=${encodeURIComponent(email)}`);
    const data = await response.json(); // depends on your script returning JSON
    res.status(200).json({ message: data.message || "Added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add email" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
