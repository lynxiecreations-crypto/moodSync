const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let currentMood = {
  mood: "Happy 😄",
  note: "Keep pushing forward!"
};

// Get mood
app.get("/api/mood", (req, res) => {
  res.json(currentMood);
});

// Update mood
app.post("/api/mood", (req, res) => {
  const { mood, note } = req.body;
  currentMood = { mood, note };
  res.json({ message: "Mood updated successfully!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



