const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());

// absolute static path
app.use(express.static(path.resolve(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "public", "index.html"));
});

let appointments = [];

app.post("/api/appointments", (req, res) => {
  appointments.push(req.body);
  console.log("Saved:", req.body);
  res.json({ ok: true });
});

app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

app.listen(3000, () => {
  console.log("RUNNING ON http://localhost:3000");
});